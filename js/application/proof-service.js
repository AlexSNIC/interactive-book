window.ProofService = (() => {
  class ProofService {
    constructor(repository) {
      this.repository = repository;
    }

    getProofs() {
      return this.repository.getAll();
    }

    getProof(id) {
      return this.repository.getById(id);
    }

    search(query) {
      return this.getProofs().filter((proof) => proof.matches(query));
    }

    clampStep(proof, step) {
      if (!proof || !proof.hasDetailedSteps()) return 0;
      const numericStep = Number.isInteger(step) ? step : 0;
      return Math.max(0, Math.min(numericStep, proof.steps.length - 1));
    }
  }

  return { ProofService };
})();
