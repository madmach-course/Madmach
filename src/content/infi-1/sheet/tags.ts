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

  // L4 additions to earlier exercises: c/0 and one-sided limits
  'E6003.a': ['I.c-over-zero', 'I.one-sided'],
  'E6005.a': ['I.one-sided', 'I.c-over-zero'],
  'E7009.a': ['I.one-sided', 'I.check-hypotheses'],

  // G706–G708 claim 15, the sandwich theorem, the summary question
  'E7016.g': ['I.isolate-by-laws', 'I.check-hypotheses'],
  'E7017.g': ['I.sandwich'],
  'E7018.g': ['I.sandwich', 'I.bound-factors'],
  'E7019.g': ['I.sandwich'],
  'E7020.g': ['I.collect-conditions', 'I.one-sided', 'I.isolate-by-laws'],

  // G800–G801 one-sided limits, and by the definition
  'E8000.g': ['I.split-cases', 'I.one-sided'],
  'E8001.g': ['I.one-sided', 'I.conjugate'],
  'E8002.g': ['I.split-cases', 'I.one-sided'],
  'E8003.g': ['I.one-sided'],
  'E8004.g': ['I.eps-delta', 'I.one-sided', 'I.bound-factors'],
  'E8005.g': ['I.eps-delta', 'I.one-sided'],
  'E8006.g': ['I.eps-delta', 'I.bound-factors'],

  // G802–G803 infinite one-sided limits
  'E8007.g': ['I.c-over-zero'],
  'E8008.g': ['I.c-over-zero', 'I.sign-chart'],
  'E8009.g': ['I.root-factor', 'I.c-over-zero'],

  // G804 find M
  'E8010.g': ['I.bound-factors', 'I.root-factor'],

  // G805 by the definition: infinite limits and limits at infinity
  'E8011.g': ['I.eps-delta', 'I.one-sided'],
  'E8012.g': ['I.def-infinity'],
  'E8013.g': ['I.def-infinity'],
  'E8014.g': ['I.def-infinity'],
  'E8015.g': ['I.def-infinity'],
  'E8016.g': ['I.def-infinity', 'I.bound-factors'],
  'E8017.g': ['I.def-infinity', 'I.bound-factors'],
  'E8018.g': ['I.def-infinity'],
  'E8019.g': ['I.def-infinity'],

  // G806 limits at infinity
  'E8020.g': ['I.highest-power'],
  'E8021.g': ['I.highest-power'],
  'E8022.g': ['I.highest-power'],
  'E8023.g': ['I.highest-power'],
  'E8024.g': ['I.infinity-arithmetic', 'I.conjugate', 'I.highest-power'],
  'E8025.g': ['I.infinity-arithmetic'],
  'E8026.g': ['I.check-hypotheses', 'I.highest-power'],

  // G807 asymptotes
  'E8027.g': ['I.collect-conditions', 'I.c-over-zero', 'I.highest-power'],
  'E8028.g': ['I.c-over-zero', 'I.root-factor', 'I.highest-power'],

  // G808 a bound at infinity
  'E8029.g': ['I.bound-factors'],
  'E8030.g': ['I.conjugate', 'I.bound-factors'],
  // G703, added after lesson 5
  'E7005.a': ['I.continuity-rules'],

  // G900 discontinuities from a graph
  'E9000.a': ['I.read-graph', 'I.continuity-point'],
  'E9001.a': ['I.read-graph', 'I.continuity-point'],
  'E9002.a': ['I.read-graph', 'I.continuity-point'],
  'E9003.a': ['I.read-graph', 'I.continuity-point'],
  'E9004.a': ['I.read-graph', 'I.continuity-point'],

  // G901 points of continuity and discontinuity
  'E9005.a': ['I.continuity-point', 'I.one-sided', 'I.continuity-rules'],
  'E9006.a': ['I.continuity-point', 'I.root-factor', 'I.conjugate'],
  'E9007.a': ['I.continuity-point', 'I.c-over-zero', 'I.split-cases'],
  'E9008.a': ['I.sin-over-x', 'I.continuity-point'],
  'E9009.a': ['I.zero-times-bounded', 'I.continuity-rules'],

  // G902 continuity at a point
  'E9010.a': ['I.collect-conditions', 'I.continuity-point'],
  'E9011.a': ['I.split-cases', 'I.one-sided', 'I.continuity-point'],
  'E9012.a': ['I.root-factor', 'I.continuity-point', 'I.c-over-zero'],

  // G903 continuity on an interval
  'E9013.a': ['I.continuity-rules'],
  'E9014.a': ['I.continuity-rules', 'I.inside-out'],
  'E9015.a': ['I.continuity-rules'],

  // G904 the largest domain of continuity
  'E9016.a': ['I.continuity-rules', 'I.root-factor'],
  'E9017.a': ['I.collect-conditions', 'I.continuity-rules'],
  'E9018.a': ['I.continuity-rules', 'I.inside-out'],
  'E9019.a': ['I.continuity-point', 'I.one-sided'],

  // G905 parameters
  'E9020.a': ['I.continuity-point', 'I.conjugate', 'I.from-end'],
  'E9021.a': ['I.continuity-point', 'I.sin-over-x'],

  // G906 trigonometric limits
  'E9022.a': ['I.sin-over-x'],
  'E9023.a': ['I.sin-over-x'],
  'E9024.a': ['I.sin-over-x'],
  'E9025.a': ['I.one-sided', 'I.sin-over-x'],
  'E9026.a': ['I.substitute-inner', 'I.sin-over-x'],
  'E9027.a': ['I.substitute-inner', 'I.sin-over-x'],
  'E9028.a': ['I.substitute-inner', 'I.sin-over-x'],

  // G907 inverse trigonometric limits
  'E9029.a': ['I.collect-conditions', 'I.one-sided'],
  'E9030.a': ['I.substitute-inner', 'I.highest-power'],
  'E9031.a': ['I.substitute-inner', 'I.highest-power'],
  'E9032.a': ['I.substitute-inner', 'I.highest-power'],
  'E9033.a': ['I.zero-times-bounded'],
  'E9034.a': ['I.conjugate', 'I.substitute-inner'],
  'E9035.a': ['I.collect-conditions'],

  // G908 continuous only at 0
  'E9036.a': ['I.zero-times-bounded', 'I.isolate-by-laws'],

  // G1000 exponential and logarithmic limits
  'E10000.a': ['I.collect-conditions', 'I.one-sided'],
  'E10001.a': ['I.substitute-inner', 'I.root-factor'],
  'E10002.a': ['I.substitute-inner', 'I.highest-power'],
  'E10003.a': ['I.highest-power', 'I.substitute-inner'],

  // G1001 one-sided limits with exponentials
  'E10004.a': ['I.one-sided', 'I.substitute-inner'],
  'E10005.a': ['I.one-sided', 'I.c-over-zero', 'I.substitute-inner'],

  // G1002 one to the infinity, and logarithms
  'E10006.a': ['I.one-to-infinity'],
  'E10007.a': ['I.one-to-infinity'],
  'E10008.a': ['I.highest-power'],
  'E10009.a': ['I.substitute-inner'],

  // G1003 a variable base and exponent
  'E10010.a': ['I.exp-log-form', 'I.substitute-inner'],
  'E10011.a': ['I.exp-log-form', 'I.c-over-zero', 'I.infinity-arithmetic'],
  'E10012.a': ['I.exp-log-form', 'I.infinity-arithmetic'],

  // G1004 a logarithm of one to the infinity
  'E10013.a': ['I.one-to-infinity'],
  'E10014.a': ['I.substitute-inner', 'I.one-to-infinity'],
  'E10015.a': ['I.one-to-infinity', 'I.sin-over-x'],

  // G1005 asymptotes of variable powers
  'E10016.a': ['I.one-to-infinity'],
  'E10017.a': ['I.collect-conditions', 'I.one-to-infinity', 'I.c-over-zero'],

  // G1100 the intermediate value theorem
  'E11000.a': ['I.ivt-sign', 'I.solve-for-x'],
  'E11001.a': ['I.ivt-sign'],
  'E11002.a': ['I.ivt-sign'],
  'E11003.a': ['I.ivt-sign'],

  // G1101 open intervals, and the continuity condition
  'E11004.a': ['I.ivt-sign'],
  'E11005.a': ['I.counterexample', 'I.check-hypotheses'],
  'E11006.a': ['I.ivt-sign', 'I.c-over-zero'],
  'E11007.a': ['I.ivt-sign', 'I.c-over-zero'],
  'E11008.a': ['I.solve-for-x'],
  'E11009.a': ['I.check-hypotheses', 'I.c-over-zero'],
  'E11010.a': ['I.ivt-sign', 'I.c-over-zero'],

  // G1200 the derivative by the definition, and the tangent
  'E12000.a': ['I.difference-quotient', 'I.tangent-line'],
  'E12001.a': ['I.difference-quotient', 'I.tangent-line'],
  'E12002.a': ['I.difference-quotient', 'I.conjugate', 'I.tangent-line'],
  'E12003.a': ['I.difference-quotient', 'I.conjugate', 'I.tangent-line'],
  'E12004.a': ['I.difference-quotient', 'I.conjugate', 'I.tangent-line'],

  // G1201 differentiable at a point
  'E12005.a': ['I.one-sided-derivative'],
  'E12006.a': ['I.difference-quotient', 'I.contradiction-gap'],
  'E12007.a': ['I.difference-quotient', 'I.zero-times-bounded'],

  // G1202 by the rules
  'E12008.a': ['I.tangent-line'],

  // G1203 one-sided derivatives
  'E12009.a': ['I.one-sided-derivative', 'I.split-cases'],
  'E12010.a': ['I.one-sided-derivative', 'I.continuity-point', 'I.c-over-zero'],
  'E12011.a': ['I.one-sided-derivative', 'I.c-over-zero'],

  // G1204 a value and a derivative from a given limit
  'E12012.a': ['I.isolate-by-laws'],
  'E12013.a': ['I.difference-quotient'],
};
