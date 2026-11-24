/** The ideas each lesson-based solution applies, keyed by solution id: 1–3, the main one first. Generic solutions are not listed. */
export const tags: Record<string, string[]> = {
  // G100 maximal domain
  'E1000.a': ['I.collect-conditions', 'I.sign-chart'],
  'E1001.a': ['I.collect-conditions'],

  // G101 is the correspondence a function?
  'E1002.a': ['I.unfold-definition'],
  'E1003.a': ['I.unfold-definition', 'I.counterexample'],
  'E1004.a': ['I.unfold-definition', 'I.solve-for-x'],
  'E1005.a': ['I.unfold-definition', 'I.collect-conditions', 'I.counterexample'],

  // G102 image, and onto
  'E1006.a': ['I.solve-for-x', 'I.unfold-definition'],
  'E1007.a': ['I.double-inequality', 'I.unfold-definition'],
  'E1008.a': ['I.solve-for-x', 'I.unfold-definition'],
  'E1009.a': ['I.solve-for-x', 'I.unfold-definition'],
  'E1010.a': ['I.solve-for-x', 'I.unfold-definition'],
  'E1011.a': ['I.solve-for-x', 'I.unfold-definition'],
  'E1012.a': ['I.solve-for-x', 'I.read-graph', 'I.unfold-definition'],

  // G103–G104 image, one-to-one and onto
  'E1013.a': ['I.solve-for-x', 'I.assume-equal', 'I.unfold-definition'],
  'E1014.a': ['I.solve-for-x', 'I.counterexample', 'I.read-graph'],
  'E1015.a': ['I.solve-for-x', 'I.counterexample', 'I.unfold-definition'],

  // G105 parity
  'E1016.a': ['I.unfold-definition'],
  'E1017.a': ['I.unfold-definition', 'I.counterexample'],
  'E1018.a': ['I.unfold-definition', 'I.collect-conditions'],
  'E1019.a': ['I.unfold-definition'],

  // G300 sketch, domain, image and one-to-one (absolute value, piecewise)
  'E3000.a': ['I.split-cases', 'I.read-graph', 'I.counterexample'],
  'E3001.a': ['I.split-cases', 'I.collect-conditions', 'I.counterexample'],
  'E3002.a': ['I.split-cases', 'I.sign-chart', 'I.read-graph'],
  'E3003.a': ['I.split-cases', 'I.read-graph', 'I.counterexample'],

  // G301 the floor function
  'E3004.a': ['I.unfold-definition', 'I.double-inequality'],
  'E3005.a': ['I.unfold-definition', 'I.double-inequality'],
  'E3006.a': ['I.double-inequality', 'I.split-cases'],
  'E3007.a': ['I.double-inequality', 'I.from-end'],
  'E3008.a': ['I.double-inequality'],

  // G1 prove: inequalities and absolute value
  'E1.a': ['I.from-end'],
  'E2.a': ['I.double-inequality'],
  'E3.a': ['I.split-cases'],
  'E4.a': ['I.split-cases', 'I.from-end'],
  'E5.a': ['I.from-end'],
  'E6.a': ['I.from-end'],
  'E7.a': ['I.add-subtract'],
  'E8.a': ['I.add-subtract', 'I.double-inequality'],
  'E9.a': ['I.bound-factors'],
  'E10.a': ['I.add-subtract', 'I.bound-factors'],
  'E11.a': ['I.add-subtract'],

  // G2 solve: absolute value
  'E12.a': ['I.double-inequality'],
  'E13.a': ['I.sign-chart', 'I.collect-conditions'],

  // G302–G303 quotient and remainder
  'E3009.a': ['I.long-division'],
  'E3010.a': ['I.long-division', 'I.root-factor'],
  'E3011.a': ['I.long-division'],
  'E3012.a': ['I.long-division'],
  'E3013.a': ['I.long-division'],

  // G304–G305 divisibility without dividing
  'E3014.a': ['I.root-factor'],
  'E3015.a': ['I.root-factor'],

  // G400 operations on functions
  'E4000.g': ['I.collect-conditions'],
  'E4001.g': ['I.collect-conditions'],

  // G401 composition, decomposition, the unknown function
  'E4002.g': ['I.unfold-definition', 'I.inside-out', 'I.collect-conditions'],
  'E4003.g': ['I.unfold-definition', 'I.inside-out', 'I.collect-conditions'],
  'E4004.g': ['I.unfold-definition', 'I.inside-out', 'I.collect-conditions'],
  'E4005.g': ['I.inside-out'],
  'E4006.g': ['I.inside-out'],
  'E4007.g': ['I.inside-out', 'I.solve-for-x'],
  'E4008.g': ['I.inside-out'],

  // G402 parity and composition
  'E4009.g': ['I.unfold-definition', 'I.inside-out'],
  'E4010.g': ['I.unfold-definition'],
  'E4011.g': ['I.unfold-definition'],

  // G500 invertible functions
  'E5000.g': ['I.monotone', 'I.solve-for-x', 'I.transform-graph'],
  'E5001.g': ['I.monotone', 'I.solve-for-x', 'I.swap-domain-image'],
  'E5002.g': ['I.monotone', 'I.solve-for-x', 'I.swap-domain-image'],

  // G501 values of inverse trigonometric functions
  'E5003.g': ['I.swap-domain-image', 'I.name-angle'],
  'E5004.g': ['I.swap-domain-image', 'I.name-angle'],
  'E5005.g': ['I.swap-domain-image', 'I.name-angle'],
  'E5006.g': ['I.swap-domain-image', 'I.name-angle'],
  'E5007.g': ['I.check-hypotheses', 'I.swap-domain-image'],
  'E5008.g': ['I.name-angle', 'I.swap-domain-image'],

  // G502 identities with inverse trigonometric functions
  'E5009.g': ['I.check-hypotheses', 'I.swap-domain-image'],
  'E5010.g': ['I.check-hypotheses', 'I.swap-domain-image'],
  'E5011.g': ['I.name-angle', 'I.collect-conditions'],
  'E5012.g': ['I.name-angle', 'I.swap-domain-image'],
  'E5013.g': ['I.name-angle', 'I.swap-domain-image'],
  'E5014.g': ['I.name-angle', 'I.swap-domain-image'],
  'E5015.g': ['I.name-angle', 'I.swap-domain-image', 'I.check-hypotheses'],
  'E5016.g': ['I.collect-conditions', 'I.counterexample', 'I.monotone'],
  'E5017.g': ['I.assume-equal', 'I.solve-for-x', 'I.swap-domain-image'],

  // G600–G601 limits from a graph, and from a sketch
  'E6000.g': ['I.read-graph'],
  'E6001.g': ['I.split-cases', 'I.read-graph'],
  'E6002.g': ['I.split-cases', 'I.read-graph'],
  'E6003.g': ['I.transform-graph', 'I.read-graph'],
  'E6004.g': ['I.split-cases', 'I.read-graph'],
  'E6005.g': ['I.split-cases', 'I.read-graph'],

  // G602 δ for a given ε
  'E6006.g': ['I.root-factor', 'I.bound-factors'],
  'E6007.g': ['I.bound-factors', 'I.root-factor', 'I.double-inequality'],

  // G603 a limit by the definition
  'E6008.g': ['I.eps-delta', 'I.root-factor'],
  'E6009.g': ['I.eps-delta', 'I.root-factor'],
  'E6010.g': ['I.eps-delta', 'I.add-subtract', 'I.bound-factors'],
  'E6011.g': ['I.eps-delta', 'I.add-subtract', 'I.bound-factors'],

  // G604 the limit does not exist
  'E6012.g': ['I.contradiction-gap'],
  'E6013.g': ['I.contradiction-gap'],

  // G605 limit of the absolute value
  'E6014.g': ['I.unfold-definition', 'I.eps-delta'],

  // G700–G701 prove or disprove: limits of sums and products
  'E7000.g': ['I.counterexample', 'I.check-hypotheses'],
  'E7001.g': ['I.counterexample', 'I.zero-times-bounded'],
  'E7002.g': ['I.counterexample', 'I.contradiction-gap'],

  // G702 bounded functions
  'E7003.g': ['I.read-graph'],
  'E7004.g': ['I.read-graph'],

  // G703 zero times bounded
  'E7005.g': ['I.zero-times-bounded', 'I.bound-factors'],

  // G704 limits by the laws, or "cannot"
  'E7006.g': ['I.check-hypotheses'],
  'E7007.g': ['I.check-hypotheses'],
  'E7008.g': ['I.check-hypotheses'],
  'E7009.g': ['I.check-hypotheses', 'I.collect-conditions'],

  // G705 limits of the form 0/0
  'E7010.g': ['I.root-factor'],
  'E7011.g': ['I.root-factor', 'I.long-division'],
  'E7012.g': ['I.conjugate', 'I.root-factor'],
  'E7013.g': ['I.conjugate', 'I.check-hypotheses'],
  'E7014.g': ['I.conjugate', 'I.root-factor'],
  'E7015.g': ['I.conjugate', 'I.check-hypotheses'],
};
