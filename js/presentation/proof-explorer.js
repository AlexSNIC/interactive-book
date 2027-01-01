window.ProofExplorer = (() => {
  class ProofExplorer {
    constructor(service) {
      this.service = service;
      this.selectedId = null;
      this.currentStep = 0;
      this.elements = this.collectElements();
      this.bindEvents();
      this.renderTree(this.service.getProofs());
      const firstProof = this.service.getProofs()[0];
      if (firstProof) this.selectProof(firstProof.id);
    }

    collectElements() {
      return {
        tree: document.getElementById("proof-tree"),
        search: document.getElementById("proof-search"),
        detailType: document.getElementById("detail-type"),
        detailTitle: document.getElementById("detail-title"),
        stage: document.getElementById("proof-stage"),
        stepCount: document.getElementById("step-count"),
        stepTitle: document.getElementById("step-title"),
        stepText: document.getElementById("step-text"),
        previous: document.getElementById("previous-button"),
        next: document.getElementById("next-button"),
        reset: document.getElementById("reset-button")
      };
    }

    bindEvents() {
      this.elements.search.addEventListener("input", () => {
        this.renderTree(this.service.search(this.elements.search.value));
      });
      this.elements.previous.addEventListener("click", () => this.previousStep());
      this.elements.next.addEventListener("click", () => this.nextStep());
      this.elements.reset.addEventListener("click", () => this.resetProof());
    }

    renderTree(proofs) {
      this.elements.tree.replaceChildren();

      proofs.forEach((proof) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "proof-node";
        button.dataset.id = proof.id;
        button.dataset.depth = String(proof.depth);
        button.setAttribute("role", "treeitem");
        button.setAttribute("aria-selected", String(proof.id === this.selectedId));
        if (proof.id === this.selectedId) button.classList.add("active");

        const number = document.createElement("span");
        number.className = "node-number";
        number.textContent = proof.number;

        const copy = document.createElement("span");
        copy.className = "node-copy";
        const title = document.createElement("strong");
        title.textContent = proof.title;
        const subtitle = document.createElement("span");
        subtitle.textContent = proof.subtitle;
        copy.append(title, subtitle);

        button.append(number, copy);
        button.addEventListener("click", () => this.selectProof(proof.id));
        this.elements.tree.appendChild(button);
      });

      if (!proofs.length) {
        const empty = document.createElement("p");
        empty.textContent = "No propositions match.";
        empty.style.padding = "12px";
        empty.style.color = "#777165";
        this.elements.tree.appendChild(empty);
      }
    }

    selectProof(id) {
      const proof = this.service.getProof(id);
      if (!proof) return;
      this.selectedId = proof.id;
      this.currentStep = 0;
      this.renderTree(this.service.search(this.elements.search.value));
      this.updateDetail(proof);
    }

    updateDetail(proof) {
      this.elements.detailType.textContent = proof.number;
      this.elements.detailTitle.textContent = proof.title;

      if (!proof.hasDetailedSteps()) {
        this.elements.detailType.textContent = `PROPOSITION ${proof.number}`;
        this.elements.stepCount.textContent = "DETAIL PENDING";
        this.elements.stepTitle.textContent = "Proof view not built yet";
        this.elements.stepText.textContent = "This proposition is listed in the first prototype map.";
        this.elements.stage.dataset.step = "0";
        this.elements.previous.disabled = true;
        this.elements.next.disabled = true;
        return;
      }

      this.currentStep = this.service.clampStep(proof, this.currentStep);
      const step = proof.getStep(this.currentStep);
      this.elements.stage.dataset.step = String(this.currentStep + 1);
      this.elements.stepCount.textContent = `STEP ${this.currentStep + 1} OF ${proof.steps.length}`;
      this.elements.stepTitle.textContent = step.title;
      this.elements.stepText.textContent = step.text;
      this.elements.previous.disabled = false;
      this.elements.next.disabled = false;
      this.elements.previous.disabled = this.currentStep === 0;
      this.elements.next.textContent = this.currentStep === proof.steps.length - 1 ? "Restart" : "Next step";
    }

    previousStep() {
      const proof = this.service.getProof(this.selectedId);
      if (!proof || !proof.hasDetailedSteps()) return;
      this.currentStep = this.service.clampStep(proof, this.currentStep - 1);
      this.updateDetail(proof);
    }

    nextStep() {
      const proof = this.service.getProof(this.selectedId);
      if (!proof || !proof.hasDetailedSteps()) return;
      this.currentStep = this.currentStep >= proof.steps.length - 1 ? 0 : this.currentStep + 1;
      this.updateDetail(proof);
    }

    resetProof() {
      this.currentStep = 0;
      const proof = this.service.getProof(this.selectedId);
      if (proof) this.updateDetail(proof);
    }
  }

  return { ProofExplorer };
})();
