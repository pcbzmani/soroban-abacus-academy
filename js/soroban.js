/* ==========================================================================
   Authentic 1:4 Japanese Soroban Interactive Component
   - Rod indexing: rods[0] is leftmost (highest place value),
     rods[rods.length - 1] is rightmost (ones column, placeIndex 0).
   - Each rod has { heaven: 0|1, earth: 0..4 }.
   - Guided mode can highlight exact target beads with up/down arrows.
   ========================================================================== */

(function () {
  const PLACE_NAMES = [
    '1s', '10s', '100s', '1K', '10K', '100K', '1M', '10M', '100M', '1B', '10B', '100B', '1T'
  ];

  // Pixel vertical positions inside the 274px rod:
  // Upper deck: 0..78px (beam at 78..93px)
  // Lower deck: 93..274px (4 beads * 30px = 120px, travel gap ~55px)
  const HEAVEN_INACTIVE_TOP = 10;
  const HEAVEN_ACTIVE_TOP = 44;

  function getEarthTop(beadIndex, earthCount) {
    // beadIndex: 0 (top earth bead) .. 3 (bottom earth bead)
    const isActive = beadIndex < earthCount;
    if (isActive) {
      return 97 + beadIndex * 31;
    }
    return 147 + beadIndex * 31;
  }

  class SorobanWidget {
    constructor(container, options = {}) {
      this.container = container;
      this.rodsCount = options.rods || 7;
      this.showDigits = options.showDigits !== undefined ? options.showDigits : true;
      this.showPlaces = options.showPlaces !== undefined ? options.showPlaces : true;
      this.showFooterValue = options.showFooterValue !== undefined ? options.showFooterValue : true;
      this.onChange = options.onChange || null;
      this.decimalPlaces = options.decimalPlaces || 0; // optional unit dot shift for decimals

      this.state = Array.from({ length: this.rodsCount }, () => ({ heaven: 0, earth: 0 }));
      this.guidedTargets = []; // [{ rodFromRight, type: 'heaven'|'earth', beadIndex?: number, dir: 'up'|'down' }]

      this.render();
    }

    setRodsCount(count) {
      const val = this.getValue();
      this.rodsCount = count;
      this.state = Array.from({ length: this.rodsCount }, () => ({ heaven: 0, earth: 0 }));
      this.render();
      this.setValue(val, true);
    }

    setShowDigits(flag) {
      this.showDigits = Boolean(flag);
      this.updateVisuals();
    }

    setShowPlaces(flag) {
      this.showPlaces = Boolean(flag);
      this.render();
    }

    setGuidedTargets(targets = []) {
      this.guidedTargets = targets || [];
      this.updateVisuals();
    }

    getRodDigit(rodIndex) {
      const r = this.state[rodIndex];
      return r.heaven * 5 + r.earth;
    }

    getValue() {
      let total = 0;
      for (let i = 0; i < this.rodsCount; i++) {
        total = total * 10 + this.getRodDigit(i);
      }
      if (this.decimalPlaces > 0) {
        return total / Math.pow(10, this.decimalPlaces);
      }
      return total;
    }

    setValue(num, silent = false) {
      const scaled = this.decimalPlaces > 0
        ? Math.round(Math.abs(num) * Math.pow(10, this.decimalPlaces))
        : Math.max(0, Math.floor(Math.abs(num)));

      const str = String(scaled).padStart(this.rodsCount, '0').slice(-this.rodsCount);
      for (let i = 0; i < this.rodsCount; i++) {
        const d = parseInt(str[i], 10) || 0;
        this.state[i].heaven = d >= 5 ? 1 : 0;
        this.state[i].earth = d % 5;
      }
      this.updateVisuals();
      if (!silent && this.onChange) {
        this.onChange(this.getValue(), this.getDigitsArray());
      }
    }

    getDigitsArray() {
      return this.state.map((r) => r.heaven * 5 + r.earth);
    }

    reset(silent = false) {
      this.state.forEach((r) => {
        r.heaven = 0;
        r.earth = 0;
      });
      if (!silent && window.SorobanSound) {
        window.SorobanSound.playReset();
      }
      this.updateVisuals();
      if (!silent && this.onChange) {
        this.onChange(this.getValue(), this.getDigitsArray());
      }
    }

    toggleHeaven(rodIndex) {
      const r = this.state[rodIndex];
      r.heaven = r.heaven ? 0 : 1;
      if (window.SorobanSound) window.SorobanSound.playBeadClack(1);
      this.updateVisuals();
      if (this.onChange) this.onChange(this.getValue(), this.getDigitsArray());
    }

    clickEarth(rodIndex, beadIndex) {
      const r = this.state[rodIndex];
      // Authentic Soroban slide behavior:
      // Clicking an inactive bead pushes it AND all beads above it up toward the beam.
      // Clicking an active bead pushes it AND all beads below it down away from the beam.
      if (beadIndex < r.earth) {
        r.earth = beadIndex;
      } else {
        r.earth = beadIndex + 1;
      }
      if (window.SorobanSound) window.SorobanSound.playBeadClack(0);
      this.updateVisuals();
      if (this.onChange) this.onChange(this.getValue(), this.getDigitsArray());
    }

    render() {
      this.container.innerHTML = '';

      const wrap = document.createElement('div');
      wrap.className = 'soroban-wrap';

      // Top rod digits & place labels
      const digitsRow = document.createElement('div');
      digitsRow.className = 'soroban-digits-row';
      this.digitEls = [];

      for (let i = 0; i < this.rodsCount; i++) {
        const placeIdx = this.rodsCount - 1 - i;
        const cell = document.createElement('div');
        cell.className = 'rod-digit-cell';

        const digitSpan = document.createElement('span');
        digitSpan.className = 'rod-digit';
        digitSpan.textContent = '0';
        cell.appendChild(digitSpan);
        this.digitEls.push(digitSpan);

        if (this.showPlaces) {
          const placeSpan = document.createElement('span');
          placeSpan.className = 'rod-place';
          if (this.decimalPlaces > 0) {
            const shifted = placeIdx - this.decimalPlaces;
            placeSpan.textContent = shifted >= 0 ? (PLACE_NAMES[shifted] || `10^${shifted}`) : `0.${'0'.repeat(-shifted - 1)}1`;
          } else {
            placeSpan.textContent = PLACE_NAMES[placeIdx] || `10^${placeIdx}`;
          }
          cell.appendChild(placeSpan);
        }

        digitsRow.appendChild(cell);
      }
      wrap.appendChild(digitsRow);

      // Wooden frame
      const frame = document.createElement('div');
      frame.className = 'soroban-frame';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'soroban-reset-btn';
      resetBtn.textContent = 'Reset';
      resetBtn.title = 'Clear all beads to 0';
      resetBtn.addEventListener('click', () => this.reset(false));
      frame.appendChild(resetBtn);

      const inner = document.createElement('div');
      inner.className = 'soroban-inner';

      // Horizontal reckoning beam with unit dots (teiten) every 3 rods
      const beam = document.createElement('div');
      beam.className = 'soroban-beam';
      for (let i = 0; i < this.rodsCount; i++) {
        const placeIdx = this.rodsCount - 1 - i;
        const beamCell = document.createElement('div');
        beamCell.className = 'beam-cell';
        const onesIdx = this.decimalPlaces;
        if ((placeIdx - onesIdx) >= 0 && (placeIdx - onesIdx) % 3 === 0) {
          const dot = document.createElement('span');
          dot.className = placeIdx === onesIdx ? 'unit-dot ones-dot' : 'unit-dot';
          beamCell.appendChild(dot);
        }
        beam.appendChild(beamCell);
      }
      inner.appendChild(beam);

      // Rods & Beads
      this.beadEls = [];
      for (let i = 0; i < this.rodsCount; i++) {
        const rodEl = document.createElement('div');
        rodEl.className = 'soroban-rod';

        const skewer = document.createElement('div');
        skewer.className = 'rod-skewer';
        rodEl.appendChild(skewer);

        const placeIdx = this.rodsCount - 1 - i;

        // Heaven bead (5)
        const hBtn = document.createElement('button');
        hBtn.type = 'button';
        hBtn.className = 'bead bead-heaven';
        hBtn.setAttribute('aria-label', `Column ${PLACE_NAMES[placeIdx] || placeIdx}: Heaven bead (5)`);
        hBtn.innerHTML = '<span class="bead-body"></span>';
        hBtn.addEventListener('click', () => this.toggleHeaven(i));
        rodEl.appendChild(hBtn);

        // 4 Earth beads (1 each)
        const earthBtns = [];
        for (let b = 0; b < 4; b++) {
          const eBtn = document.createElement('button');
          eBtn.type = 'button';
          eBtn.className = 'bead bead-earth';
          eBtn.setAttribute('aria-label', `Column ${PLACE_NAMES[placeIdx] || placeIdx}: Earth bead ${b + 1}`);
          eBtn.innerHTML = '<span class="bead-body"></span>';
          eBtn.addEventListener('click', () => this.clickEarth(i, b));
          rodEl.appendChild(eBtn);
          earthBtns.push(eBtn);
        }

        this.beadEls.push({ heaven: hBtn, earth: earthBtns });
        inner.appendChild(rodEl);
      }

      frame.appendChild(inner);
      wrap.appendChild(frame);

      if (this.showFooterValue) {
        const foot = document.createElement('div');
        foot.className = 'soroban-footer-value';
        foot.innerHTML = 'Soroban reads: <strong>0</strong>';
        this.footerValEl = foot.querySelector('strong');
        wrap.appendChild(foot);
      } else {
        this.footerValEl = null;
      }

      this.container.appendChild(wrap);
      this.updateVisuals();
    }

    updateVisuals() {
      for (let i = 0; i < this.rodsCount; i++) {
        const rodState = this.state[i];
        const els = this.beadEls[i];
        const rodFromRight = this.rodsCount - 1 - i;

        // Digit label
        if (this.digitEls[i]) {
          this.digitEls[i].textContent = String(this.getRodDigit(i));
          this.digitEls[i].classList.toggle('digit-hidden', !this.showDigits);
        }

        // Heaven bead
        const hEl = els.heaven;
        hEl.style.top = (rodState.heaven ? HEAVEN_ACTIVE_TOP : HEAVEN_INACTIVE_TOP) + 'px';
        hEl.classList.toggle('active', Boolean(rodState.heaven));

        // Remove old arrow if any
        const oldHArrow = hEl.querySelector('.bead-arrow');
        if (oldHArrow) oldHArrow.remove();
        hEl.classList.remove('guided-target');

        const hTarget = this.guidedTargets.find(
          (t) => t.rodFromRight === rodFromRight && t.type === 'heaven'
        );
        if (hTarget) {
          hEl.classList.add('guided-target');
          const arrow = document.createElement('span');
          arrow.className = `bead-arrow ${hTarget.dir}`;
          arrow.textContent = hTarget.dir === 'down' ? '↓' : '↑';
          hEl.appendChild(arrow);
        }

        // Earth beads
        for (let b = 0; b < 4; b++) {
          const eEl = els.earth[b];
          eEl.style.top = getEarthTop(b, rodState.earth) + 'px';
          eEl.classList.toggle('active', b < rodState.earth);

          const oldArrow = eEl.querySelector('.bead-arrow');
          if (oldArrow) oldArrow.remove();
          eEl.classList.remove('guided-target');

          const eTarget = this.guidedTargets.find(
            (t) => t.rodFromRight === rodFromRight && t.type === 'earth' && t.beadIndex === b
          );
          if (eTarget) {
            eEl.classList.add('guided-target');
            const arrow = document.createElement('span');
            arrow.className = `bead-arrow ${eTarget.dir}`;
            arrow.textContent = eTarget.dir === 'up' ? '↑' : '↓';
            eEl.appendChild(arrow);
          }
        }
      }

      if (this.footerValEl) {
        const val = this.getValue();
        this.footerValEl.textContent = this.showDigits
          ? (this.decimalPlaces > 0 ? val.toFixed(this.decimalPlaces) : val.toLocaleString())
          : 'Hidden';
      }
    }
  }

  window.SorobanWidget = SorobanWidget;
})();
