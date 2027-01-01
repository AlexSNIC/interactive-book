(() => {
  const repository = new window.ProofRepository.ProofRepository();
  const service = new window.ProofService.ProofService(repository);
  new window.ProofExplorer.ProofExplorer(service);
})();
