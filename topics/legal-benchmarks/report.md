---
title: 법률 벤치마크의 흐름과 남은 문제
subtitle: 법률 NLP 평가 문헌 조사
summary: 법률 벤치마크가 무엇을 재 왔고 어떤 한계가 되풀이되었는지를 논문 68편의 본문과 부록, 벤치마크 308편의 편수로 정리했습니다.
created: 2026-12-31
updated: 2027-01-01
---

# 법률 벤치마크의 흐름과 남은 문제

## 0. 요약

법률 벤치마크는 결과를 맞히는 시험에서 근거와 과정을 따지는 시험으로 옮겨 왔습니다. 약점 하나를 막으면 같은 물음이 다른 자리에서 돌아왔습니다. 점수가 재려던 능력을 재는가라는 물음입니다. 지금까지 살펴본 핵심 주장은 세 가지입니다.

1. 시대를 바꾼 힘은 새 모델과 함께 구할 수 있는 자료와 채점의 방법이었습니다.
2. 높은 점수의 일부는 결과의 유출, 보기의 단서, 같은 죄명 등의 지름길에서 나왔습니다. 거른 문항에서도 GPT-5.6은 보기만 보고 51.5%를 맞혔습니다 ([Ovcharov 2026, Table 3](https://arxiv.org/abs/2608.15428)).
3. 2026년에는 시점, 인용, 상담을 재는 연구가 빠르게 늘었습니다. 다만 정답과 다르지만 옹호할 수 있는 답을 채점기가 인정하는지 시험한 연구는 찾지 못했습니다 ([Nagl 2026, 8절](https://arxiv.org/abs/2610.19992)).

이 보고서에서 본문과 부록을 모두 읽은 논문은 68편이고, 동향은 2026년 12월까지 나온 법률 벤치마크 308편으로 셌습니다.

내려받기: [벤치마크 표](benchmarks.csv), [발표자료](deck.pptx)

## 1. 자료와 기술, 채점 방법이 바뀔 때마다 평가 방식도 바뀌었다

[[figure:f01]]

초기 수십 년의 연구는 손으로 옮긴 규칙과 사건 사실로 논증을 다루었습니다 ([Villata 외 2022, 4.1절](https://doi.org/10.1007/s10506-022-09327-6)). HYPO(1987)와 CATO(1995)는 양쪽의 논증을 만들고 평가는 사용자에게 맡겼습니다 ([Villata 외 2022, 6절](https://doi.org/10.1007/s10506-022-09327-6)). 판결을 수식으로 예측하려는 연구도 1957년부터 나란히 있었습니다 ([Feng 외 2026, 1절](https://aclanthology.org/2026.acl-long.2098/)).

공개된 판결 자료가 늘고 언어 처리 기술이 나아지자 글에서 바로 결과를 맞히는 연구가 늘어났습니다 ([Villata 외 2022, 4.1절](https://doi.org/10.1007/s10506-022-09327-6)). 2016년 유럽인권재판소 연구는 세 조항의 정확도를 평균해 79%를 얻었습니다 ([Aletras 외 2016, Table 2](https://doi.org/10.7717/peerj-cs.93)). 2018년 CAIL2018은 형사 사건 2,676,075건을 모았습니다 ([CAIL2018, 초록](https://arxiv.org/abs/1807.02478)). 2021년 LexGLUE는 일곱 자료를 한 묶음으로 만들었습니다 ([LexGLUE, 1절](https://arxiv.org/abs/2110.00976)).

LLM은 과제마다 학습하지 않고 지시문으로 문제를 풉니다. 2023년 LegalBench는 162개 과제를 모았습니다 ([LegalBench, 초록](https://arxiv.org/abs/2308.11462)). 한편 LLM이 판례를 지어낸다는 점도 드러났으며, 지어낸 비율은 58%에서 88%였습니다 ([Dahl 외 2024, 1절](https://arxiv.org/abs/2401.01301)). 2025년부터는 서술형 답을 전문가의 루브릭과 LLM으로 채점합니다 ([PRBench, Table 3](https://arxiv.org/abs/2511.11562)).

## 2. 인용, 시점, 상담은 늘고 규칙 적용만 비중이 줄었다

[[figure:f02]]

법률 벤치마크는 2025년에서 2026년 사이에 약 1.7배로 늘었습니다. 모두 308편 가운데 2025년은 81편, 2026년은 140편입니다. 견줄 기준을 보면 제목에 benchmark가 든 cs.CL 논문은 같은 기간 1,476편에서 2,060편으로 약 1.4배였습니다. 각 논문은 제목과 초록으로 분류했으며 한 편이 여러 능력에 들어갑니다.

세부 능력 가운데 인용, 시점, 답하지 않기, 에이전트, 상담 편수는 2025년에서 2026년 사이에 늘었습니다. 인용과 환각은 9편에서 35편으로 증가했습니다. 시점과 개정된 법은 2편에서 16편, 답하지 않기는 0편에서 14편이 되었습니다. 에이전트는 5편에서 14편, 여러 차례 상담은 3편에서 11편으로 늘었습니다.

한편 규칙 적용은 편수는 늘었고 비중은 줄었습니다. 같은 기간 결과 예측은 9편에서 18편이 되었습니다. 규칙 적용은 39편에서 47편으로 늘었습니다.

## 3. 판결 예측 점수에 결과 흔적이 섞여 있으나 유출만으로 다 설명되지 않는다

[[figure:f03]]

판결 예측에서는 판결 뒤 문서와 라벨의 흔적이 점수에 섞여 있습니다. 171편 가운데 판결 전 자료를 쓴 연구는 12편입니다 ([Medvedeva와 McBride 2023, 3절](https://aclanthology.org/2023.nllp-1.9/)). 유럽인권재판소에서는 판결문 사실 대신 재판 전에 보낸 문서를 쓰면 정확도가 10% 안팎 떨어졌습니다 ([Villata 외 2022, 6절](https://doi.org/10.1007/s10506-022-09327-6)). Medvedeva의 연구를 다시 인용한 이 정리에서 판사 이름만으로도 60~70%였습니다 ([Villata 외 2022, 6절](https://doi.org/10.1007/s10506-022-09327-6)). 인도 ILDC는 결론은 지웠지만 이유가 남았고, 문서의 처음, 가운데, 끝을 견준 실험에서 마지막 512토큰을 넣은 것이 가장 좋았습니다 ([ILDC, 5.1절](https://arxiv.org/abs/2105.13562)). 다섯 나라 법원 자료에서 라벨 이름을 가리자 한 모델이 99.8에서 52.3으로 떨어졌습니다 ([Multi-Legal-Bench, 6절](https://arxiv.org/abs/2605.29738)).

그러나 유출만으로 점수를 다 설명하지 못하며, 유출 여부 판단도 엇갈립니다. 영국 고용심판소 자료에서 결과를 드러내는 세 낱말 표현 200개만 넣어도 Macro-F1은 56.07입니다 ([Watson 외 2026, 3.4절](https://arxiv.org/abs/2607.04261)). 사람은 약 51입니다 ([Watson 외 2026, 3.1절](https://arxiv.org/abs/2607.04261)). 그 표현을 지우고 다시 학습하면 61.62로, 원래 62.27에서 점수가 거의 남습니다 ([Watson 외 2026, 3.4절](https://arxiv.org/abs/2607.04261)). 어떤 표현이 유출인지에 대해 사람끼리의 일치는 73%, LLM과 교수의 일치는 53%입니다 ([Watson 외 2026, 2.4절](https://arxiv.org/abs/2607.04261)).

## 4. 보기만 보거나 법을 빼고 사실만 주어도 높은 점수가 나온 과제가 있다

[[figure:f04]]

객관식 문항을 걸러도 더 강한 모델은 보기만 보고 답을 맞힙니다. 우크라이나 법관 시험에서는 Claude Haiku 4.5가 보기만 보고 맞힌 문항을 버렸습니다. 남은 8,128문항은 네 보기라 우연이 0.25이지만, Haiku는 0.204, GPT-5.6은 0.515를 얻었습니다 ([Ovcharov 2026, 초록, Table 3](https://arxiv.org/abs/2608.15428)). LEXam에서도 보기를 4개에서 32개로 늘리자 한 모델의 정확도가 68.61%에서 35.62%로 낮아졌습니다 ([LEXam, Table 2](https://arxiv.org/abs/2505.12864)).

판례 검색에서도 비슷한 양상이 나타납니다. LeCaRDv2에서는 죄명이 같은 판례를 앞에 놓는 규칙이 0.8762, 학습한 가장 나은 시스템이 0.8774를 기록했습니다 ([Liu 외 2026, Table 3](https://arxiv.org/abs/2606.12993)). 이 규칙은 정답으로 주어진 죄명을 씁니다. 다만 같은 규칙은 CAIL2022에서 가장 나은 시스템에 미치지 못했습니다.

결정 과제에서도 법을 뺀 입력만으로 높은 점수가 나옵니다. DeonticBench의 이민 결정 과제에서는 법을 빼고 사실만 주어도 85.6%이며, 가장 많은 라벨만 고르면 62.7%입니다 ([DeonticBench, Appendix B.5](https://arxiv.org/abs/2604.04443)).

## 5. 답이 맞아도 근거는 틀릴 수 있다

[[figure:f05]]

모델과 에이전트는 답을 맞혀도 근거를 틀리거나 모든 기준을 채우지 못할 수 있습니다. 대만 변호사시험 형사법에서 네 모델의 유효한 응답 전체 중 24.0~42.4%는 답이 맞고 정답 조문이 없거나 틀렸습니다 ([Liao 2026, 4.1절, Table 6](https://arxiv.org/abs/2608.02621)). 맞은 답만 분모로 세면 그중 34.9~66.3%가 정답 조문을 놓쳤습니다 ([Liao 2026, 4.1절, Table 6](https://arxiv.org/abs/2608.02621)). 앞선 두 비율은 유효한 응답 전체와 맞은 답으로 분모가 서로 다릅니다. 어려운 문항만 남긴 자료에서는 법률 에이전트가 답을 맞힌 실행에서도 평균 68%에 법률 내용의 오류가 있었습니다 ([LexAgentHallu, 3.2절, 4.3절](https://arxiv.org/abs/2609.09754)). Legal Research Bench에서 모든 기준을 채운 답은 가장 나은 에이전트에서도 42.9%였습니다 ([Legal Research Bench, 5절](https://arxiv.org/abs/2610.00609)).

이러한 근거 오류 가운데 인용 문제는 원문을 주면 줄어들지만, 틀린 인용을 찾는 성능에는 한계가 남습니다. 인용할 판례의 원문을 주자 GPT-4o의 목록에 없는 인용은 71.49%에서 6.41%로, Llama-3는 7.17%에서 4.60%로 줄었습니다 ([CLERC, Table 4](https://arxiv.org/abs/2406.17186)). 반면 틀린 인용을 찾는 과제에서 가장 높은 F1은 68.8%였습니다 ([Patty Liu 외 2026, Table 2](https://arxiv.org/abs/2606.21155)).

## 6. 잘게 나눈 항목 채점은 전문가와 비슷하나 사건 채점과 비용이 문제다

[[figure:f06]]

잘게 나눈 항목에서는 카파 계수 기준 LLM 채점이 전문가와 비슷합니다. PRBench는 LLM과 전문가 0.603, 전문가끼리 0.589입니다 ([PRBench, Table 3](https://arxiv.org/abs/2511.11562)). Legal Research Bench는 변호사 다수결과의 일치가 LLM 0.715, 변호사 한 사람씩 0.644입니다 ([Legal Research Bench, 4.2절](https://arxiv.org/abs/2610.00609)). LexRubric은 0.589입니다 ([LexRubric, Table 6](https://arxiv.org/abs/2606.09389)).

그러나 실제 사건 답안에서는 양상이 다르고 채점 문제도 남습니다. LegalScope에서 자동 점수와 사람 점수의 상관은 시험 .910, 사건 .312입니다 ([LegalScope, Table 9](https://arxiv.org/abs/2611.35671)). LEXam에서 전문가 세 명의 일치도는 QWK .49입니다 ([LEXam, 5.1절](https://arxiv.org/abs/2505.12864)). 정답과 다르지만 옹호할 수 있는 답을 인정하는지 시험한 자동 채점기는 찾지 못했다는 정리가 있습니다 ([Nagl 2026, 8절](https://arxiv.org/abs/2610.19992)). 우리의 검색에서도 찾지 못했습니다.

여기에 전문가 시간과 자료 비용도 큽니다. PLawBench는 문항마다 약 3시간이 걸립니다 ([PLawBench, 부록 B.1](https://arxiv.org/abs/2601.16669)). Legal Research Bench는 변호사 약 4시간이 듭니다 ([Legal Research Bench, 3.1절](https://arxiv.org/abs/2610.00609)). CUAD는 자료의 값을 200만 달러 넘게 추산합니다 ([CUAD, 1절](https://arxiv.org/abs/2103.06268)).

## 7. 한계 하나를 다루면 다음 한계가 드러났다

[[figure:f07]]

법률 NLP의 아홉 가지 한계마다 지적한 연구와 다룬 방법, 풀린 만큼과 남은 것은 다음과 같습니다.

| 한계 | 지적한 연구 | 다룬 방법 | 풀린 만큼 | 남은 것 |
| --- | --- | --- | --- | --- |
| 결과의 유출 | [Aletras 외 2016, Case structure](https://doi.org/10.7717/peerj-cs.93) | 유출 표현을 지우고 다시 학습 [Watson 외 2026, 3.4절](https://arxiv.org/abs/2607.04261) | 유출의 크기를 잴 수 있게 됨 | 판결 전 서류로 만든 큰 자료 |
| 외운 답 | LawBench가 한 모델의 97.59점을 의심 [LawBench, 4.4절](https://arxiv.org/abs/2309.16289) | 법과 사건의 숫자를 바꿈 [Kordjamshidi 외 2026, Table 8](https://arxiv.org/abs/2605.16052) | 수치 추론 함의 문항에 직접 답할 때 GPT-5는 98에서 73, GPT-4.1은 80에서 84 | 하락 가운데 외운 법의 몫 |
| 객관식의 단서 | [Ovcharov 2026, Table 3](https://arxiv.org/abs/2608.15428) | 서술형과 루브릭 | 보기만 준 점수로 단서의 크기를 잼 | 더 강한 모델에 다시 뚫림 |
| 맞은 답과 틀린 근거 | [Magesh 외 2024, 4절](https://arxiv.org/abs/2405.20362) | 모든 기준과 인용을 통과해야 인정 [Legal Research Bench, 5절](https://arxiv.org/abs/2610.00609) | 가장 나은 에이전트 42.9% | 근거를 사람이 확인하는 비용 |
| 채점의 믿음 | LawBench가 ROUGE-L의 한계를 적음 [LawBench, Limitations](https://arxiv.org/abs/2309.16289) | 전문가 루브릭과 LLM 채점 [PRBench, Table 3](https://arxiv.org/abs/2511.11562) | 잘게 나눈 항목은 전문가와 비슷 | 실제 사건의 답안, 옹호할 수 있는 다른 답 |
| 바뀌는 법 | [LawShift, 1절](https://proceedings.neurips.cc/paper_files/paper/2025/file/adf82a0a1d52d93961476458b9566a2b-Paper-Datasets_and_Benchmarks_Track.pdf) | 날짜에 맞는 판본을 찾아 줌 [Prior 외 2026, Table 1](https://arxiv.org/abs/2605.23497) | 독일 법에서 학습 뒤 바뀐 문항은 두 모델의 결론 만점이 83% 이상 | 추론의 만점은 절반 안팎 |
| 나라마다 다른 법 | [LEXTREME, Limitations](https://arxiv.org/abs/2301.13126) | 같은 사실을 세 나라의 법으로 물음 [CrossLex, Table 2](https://arxiv.org/abs/2608.01292) | GPT-5.6이 세 결론을 모두 맞힌 비율 98.1% | 결론마다 나라를 이으면 GPT-5.6 43.7%, Claude-4.8 86.9% |
| 전문가의 비용 | [CUAD, 1절](https://arxiv.org/abs/2103.06268) | LLM 초안을 전문가가 고침 [KoBLEX, Table 7](https://arxiv.org/abs/2509.01324) | 초안 3,035개에서 226개를 남김 | 버린 초안이 많음 |
| 실제 일과의 거리 | [InsufficiencyBench, Table 4](https://arxiv.org/abs/2608.20220) | 상담과 업무의 과정을 채점 [DLawBench, Table 4](https://arxiv.org/abs/2606.13931) | 빠진 사실 찾기의 F2 0.455, 상담 뒤 해결 점수 0.562 | 시험과 업무를 같은 난이도로 맞춘 비교 |

한계를 재거나 일부 항목을 다룬 뒤에도, 추론과 근거 확인, 자료와 비용, 실제 업무와의 비교가 남았습니다.

## 8. 일반 벤치마크의 설계는 늦게 넘어왔지만 법률이 앞선 것도 있다

[[figure:f08]]

법률 벤치마크는 일반 벤치마크의 설계를 시차를 두고 받아들였습니다. 법률 논문이 본문에서 참고했다거나 그 한계를 넘으려 했다고 적은 네 쌍만 넣었고, 시차는 두 논문의 arXiv 번호에 적힌 달의 차이입니다. GLUE(2018년 4월)에서 LexGLUE(2021년 10월)로 여러 과제를 한 점수로 묶는 설계가 42개월 뒤에 넘어왔습니다 ([LexGLUE, 1절, 3.1절](https://arxiv.org/abs/2110.00976)). BIG-bench(2022년 6월)에서 LegalBench(2023년 8월)로 여럿이 함께 만드는 과제 모음이 14개월 뒤에 이어졌습니다 ([LegalBench, 2.2절](https://arxiv.org/abs/2308.11462)). AgentBench(2023년 8월)에서 LegalAgentBench(2024년 12월)까지는 16개월이 걸렸습니다 ([LegalAgentBench, 1절](https://arxiv.org/abs/2412.17259)). HealthBench(2025년 5월)에서 PRBench(2025년 11월)로 루브릭의 계산식과 채점 지시문이 6개월 뒤에 옮겨 갔습니다 ([PRBench, 4.1절, Appendix C](https://arxiv.org/abs/2511.11562)).

반대로 법률 벤치마크가 앞선 때도 있습니다. 사법시험 문제를 쓴 JEC-QA(2019년 11월)는 MMLU(2020년 9월)보다 10개월 이릅니다. 루브릭 채점도 법률의 비공개 벤치마크 BigLaw Bench가 2024년 8월에 먼저 썼습니다 ([PRBench, Table 4, 참고문헌 23](https://arxiv.org/abs/2511.11562)).

## 9. 바뀐 법을 시험하는 연구는 2026년에 크게 늘었다

[[figure:f09]]

판결 뒤 규칙이 바뀐 법에 지금 조문을 주면 점수가 낮아지지만, 인용 F1에서는 거의 드러나지 않습니다. 태국 판결 156,650건 가운데 50.7%는 그 뒤 바뀐 법을 인용합니다 ([NitiBench+, 3절](https://arxiv.org/abs/2611.03576)). 규칙이 바뀐 428문항에서 지금의 조문을 주면 판결 때의 조문을 줄 때보다 10점 만점에 0.45점 낮습니다 ([NitiBench+, Table 9](https://arxiv.org/abs/2611.03576)). 표현만 바뀐 331문항은 차이가 0.00점입니다 ([NitiBench+, Table 9](https://arxiv.org/abs/2611.03576)). 같은 428문항에서 인용 F1은 0.04만 낮아집니다 ([NitiBench+, 6.4절](https://arxiv.org/abs/2611.03576)). 조문 번호만 맞춰 보는 지표로는 이 손실이 거의 드러나지 않습니다 ([NitiBench+, 6.4절](https://arxiv.org/abs/2611.03576)).

조문 판본을 별도 문항에서 높은 정확도로 맞히는 모델도 실제 사건에서 틀릴 때는 대부분 옛 법 대신 새 법을 씁니다. 중국 민법에서 옛 법을 써야 할 사건에 새 법을 쓴 경우는 가중 오류의 69~94%입니다 ([TALD-Bench, 4.1절](https://arxiv.org/abs/2608.14610)). 같은 모델들은 조문의 판본을 묻는 별도 문항에서 정확도 0.88~1.00을 기록합니다 ([TALD-Bench, 4.2절](https://arxiv.org/abs/2608.14610)).

날짜에 맞는 조문을 찾아 주면 만점 비율이 오르지만, 날짜별 수치와 당시 판본 과제의 최고 점수는 높지 않습니다. 독일 법에서 학습이 끝난 뒤 바뀐 조문을 검색 없이 물으면 ChatGPT-5.1의 결론 만점 비율은 40.00%입니다 ([Prior 외 2026, Table 1](https://arxiv.org/abs/2605.23497)). 같은 조건에서 Claude Sonnet 3.7은 24.35%이지만, 날짜에 맞는 조문을 찾아 주면 둘 다 83.48%입니다 ([Prior 외 2026, Table 1](https://arxiv.org/abs/2605.23497)). 노르웨이 법령의 날짜별 수치를 묻는 시험에서 가장 나은 모델은 46.7%를 기록합니다 ([norregel, Table 3](https://arxiv.org/abs/2610.29207)). 중국의 LexKairos에서 그때 시행되던 판본을 찾는 과제의 가장 높은 점수는 60.62입니다 ([LexKairos, Table 2](https://arxiv.org/abs/2608.09106)).

## 10. 한국은 과제를 넓혔으나 보기 검사와 오염 측정 실험을 찾지 못했다

[[figure:f10]]

한국의 과제는 판결문에서 뽑은 분류와 예측에서 지식과 시험으로, 다시 서술형과 업무의 위험으로 넓어졌습니다. 이 흐름은 LBOX OPEN(2022), KBL(2024), TriBench-Ko(2026)의 세 자료에서 보입니다 ([LBOX OPEN, 1절](https://arxiv.org/abs/2206.05224), [KBL, 초록](https://arxiv.org/abs/2410.08731), [TriBench-Ko, 초록](https://arxiv.org/abs/2605.03792)). 여러 과제를 묶은 자료는 LexGLUE보다 8개월, LLM용 과제 모음은 LegalBench보다 14개월 뒤에 나왔습니다. 이는 우리가 고른 두 쌍의 arXiv 날짜 차이입니다.

평가 점수는 법이나 판례를 주는 조건과 정답의 기준에 따라 바뀝니다. KCL에서 문항에 맞는 판례를 주자 Gemini 2.5 Pro의 객관식 점수가 66.1%에서 89.3%로 올랐습니다 ([KCL, Table 2](https://arxiv.org/abs/2512.24572)). 검색해서 준 법은 그렇지 않은 예가 있어, KoBLEX에서 한 번 검색한 GPT-4o는 55.00에서 36.45로 낮아졌습니다 ([KoBLEX, Table 2](https://arxiv.org/abs/2509.01324)). PLAT에서도 o3의 F1은 0.79에서 0.75로 낮아졌습니다 ([PLAT, Table 1, Table 3](https://arxiv.org/abs/2503.03444)). KCL은 맞는 판례를 주었고 뒤의 둘은 찾아서 주었으므로 조건이 다릅니다. 정답의 기준도 점수를 바꾸어, 중소기업 판정에서 같은 코드가 저자의 해석과는 98.9%, 기업의 공시와는 89.0% 맞았습니다 ([Bae 2026, Table 7](https://arxiv.org/abs/2611.24055)).

한국 자료의 평가에서는 일부 검증 항목이 확인되지 않았고, 자료 공개와 정답의 정확성 문제도 보고되었습니다. 본문을 모두 읽은 한국 자료 12편에서 보기만 보여 주는 검사와 학습 자료의 오염을 잰 실험을 찾지 못했습니다. 같은 문항을 사람이 푼 점수도 마찬가지였습니다. LEGIT의 저자는 한국 판결문이 자유롭게 공개되지 않아 인용의 정확함을 확인할 수 없었다고 적었습니다 ([LEGIT, 8절](https://arxiv.org/abs/2512.01020)). KBL은 무료로 공개된 법률 상담 자료의 정답 20%가 변호사 검토에서 틀렸다고 적었습니다 ([KBL, 3.1절](https://arxiv.org/abs/2410.08731)).

## 11. 지도는 능력 12개와 방법 5개의 각 칸을 네 가지 상태로 나눈다

[[figure:f11]]

지도는 능력 12개와 방법 5개로 구성되며 각 칸의 상태를 구분합니다. 각 칸은 많음, 드묾, 못 찾음, 맞지 않음으로 나뉩니다. 확인한 연구가 셋 이상이면 많음이고 하나나 둘이면 드묾입니다. 못 찾음은 우리의 검색으로 찾지 못했다는 뜻입니다.

### 못 찾은 칸의 까닭

지도에서 못 찾음은 여섯 칸이며, 그중 두 칸에는 문헌에서 확인된 근거가 있습니다. 먼저 의견이 갈리는 법을 서술형으로 채점하는 칸은 채점 연구를 정리한 논문도 2026년 10월까지 찾지 못했다고 적었습니다 ([Nagl 2026, 8절](https://arxiv.org/abs/2610.19992)). LEXam에서 전문가 세 명의 일치도는 QWK .49입니다 ([LEXam, 5.1절](https://arxiv.org/abs/2505.12864)). 다른 하나는 인용의 정확함을 실행으로 검산하는 칸입니다. 공개 저장소에는 공식 쪽수가 빠진 판례가 있어 인용한 쪽을 확인하기 어렵다고 적은 논문이 있습니다 ([Patty Liu 외 2026, 5.1절](https://arxiv.org/abs/2606.21155)).

나머지 네 칸에서는 까닭을 말해 주는 근거를 찾지 못했습니다. 또한 지도에서 못 찾음은 없다는 뜻과 다릅니다.

### 의견이 갈리는 법과 서술형 채점

먼저 의견이 갈리는 법과 서술형 채점에서는 정답과 다른 옹호할 수 있는 답을 채점기가 인정하는지 시험한 연구를 찾지 못했습니다. 판사의 표가 갈린 사건을 모은 자료는 있습니다 ([SV-ECHR, 초록](https://arxiv.org/abs/2402.07214)).

### 준 법과 외운 법이 다를 때

다음으로 준 법과 외운 법이 다를 때를 다룬 연구는 여덟 편입니다. 각 연구가 바꾼 것과 외운 법을 먼저 확인했는지, 오답을 나눴는지를 표로 정리했습니다.

| 연구 | 바꾼 것 | 외운 법을 먼저 확인했는가 | 오답을 나눴는가 |
| --- | --- | --- | --- |
| [Kordjamshidi 외 2026, 3.1.1절, 3.2절](https://arxiv.org/abs/2605.16052) | 조문과 사건의 숫자 | 시험 문장을 알아보는지만 확인 | 찾지 못함 |
| [LawShift, 4.1절](https://proceedings.neurips.cc/paper_files/paper/2025/file/adf82a0a1d52d93961476458b9566a2b-Paper-Datasets_and_Benchmarks_Track.pdf) | 가상의 개정 31가지 | 찾지 못함 | 나누지 않음 |
| [NitiBench+, 5.2절](https://arxiv.org/abs/2611.03576) | 판결 때와 지금의 조문 | 글 없이 푼 점수를 따로 잼 | 나누지 않음 |
| [RuleSwap, 3.1절, 5.1절](https://proceedings.mlr.press/v356/doyle26a.html) | 여러 주의 법과 가상의 법 | 찾지 못함 | 글로 설명하고 비율은 없음 |
| [TALD-Bench, 4.1절, 4.2절](https://arxiv.org/abs/2608.14610) | 적용할 법의 시점 | 판본 지식을 다른 문항으로 확인 | 옛 법과 새 법을 바꿔 쓴 오류로 나눔 |
| [Molfetta 외 2026, 3.2절](https://aclanthology.org/2026.acl-long.497/) | 잘못 고친 법률 자료 | 글 없이 푼 점수를 따로 잼 | 찾지 못함 |
| [An 2026, 4절, 6절](https://doi.org/10.5281/zenodo.23718960) | 실제 법리와 다른 가상의 법 | 찾지 못함 | 실수로 같은 답에 닿을 비율까지 계산 |
| [FiscalQA Pro, 5.3절](https://arxiv.org/abs/2608.09393) | 지금의 조문과 날짜에 맞는 조문 | 문항마다 확인하고 아는 문항을 버림 | 찾지 못함 |

문항마다 외운 법을 확인한 연구는 FiscalQA Pro 하나였습니다.

### 코드로 옮긴 법과 판결 전 서류

한편 법을 코드로 옮기는 줄은 비어 있지 않습니다. 미국 세금 서식 26종을 Lean으로 옮긴 연구가 있습니다 ([Law and Order, 1절, Appendix A.2](https://arxiv.org/abs/2610.02792)).

반면 결과 예측을 판결 전 서류로 하는 연구는 확인한 범위에서 적습니다. 영국 고용심판소의 청구서와 답변서는 연구자가 대체로 구하기 어렵다고 적은 논문이 있습니다 ([Watson 외 2026, 4절](https://arxiv.org/abs/2607.04261)).

## 부록 A. 벤치마크 59종

[[records:benchmarks.csv]]

## 부록 B. 읽은 논문 71편

| 논문 | 읽은 범위 |
|---|---|
| [GLUE: A Multi-Task Benchmark and Analysis Platform for Natural Language Understanding (Wang 외, 2019, ICLR 2019)](https://arxiv.org/abs/1804.07461) | 전체 |
| [CAIL2018: A Large-Scale Legal Dataset for Judgment Prediction (Chaojun Xiao 외, 2018, arXiv:1807.02478)](https://arxiv.org/abs/1807.02478) | 전체 |
| [SuperGLUE: A Stickier Benchmark for General-Purpose Language Understanding Systems (Wang 외, 2019, NeurIPS 2019)](https://arxiv.org/abs/1905.00537) | 전체 |
| [Neural Legal Judgment Prediction in English (Ilias Chalkidis 외, 2019, ACL)](https://arxiv.org/abs/1906.02059) | 전체 |
| [JEC-QA: A Legal-Domain Question Answering Dataset (Haoxi Zhong 외, 2019, arXiv:1911.12011)](https://arxiv.org/abs/1911.12011) | 전체 |
| [A Dataset for Statutory Reasoning in Tax Law Entailment and Question Answering (Nils Holzenberger 외, 2020, arXiv:2005.05257)](https://arxiv.org/abs/2005.05257) | 전체 |
| [Measuring Massive Multitask Language Understanding (Hendrycks 외, 2021, ICLR 2021)](https://arxiv.org/abs/2009.03300) | 전체 |
| [CUAD: An Expert-Annotated NLP Dataset for Legal Contract Review (Dan Hendrycks 외, 2021, NeurIPS 2021 Track on Datasets and Benchmarks)](https://arxiv.org/abs/2103.06268) | 전체 |
| [When Does Pretraining Help? Assessing Self-Supervised Learning for Law and the CaseHOLD Dataset of 53,000+ Legal Holdings (Lucia Zheng 외, 2021, ICAIL 2021)](https://arxiv.org/abs/2104.08671) | 전체 |
| [ILDC for CJPE: Indian Legal Documents Corpus for Court Judgment Prediction and Explanation (Vijit Malik 외, 2021, arXiv:2105.13562)](https://arxiv.org/abs/2105.13562) | 전체 |
| [LexGLUE: A Benchmark Dataset for Legal Language Understanding in English (Chalkidis et al., 2022, arXiv:2110.00976)](https://arxiv.org/abs/2110.00976) | 전체 |
| [A Multi-Task Benchmark for Korean Legal Language Understanding and Judgement Prediction (Wonseok Hwang 외, 2022, NeurIPS 2022 Datasets and Benchmarks Track)](https://arxiv.org/abs/2206.05224) | 전체 |
| [LEXTREME: A Multi-Lingual and Multi-Task Benchmark for the Legal Domain (Joel Niklaus 외, 2024, arXiv:2301.13126)](https://arxiv.org/abs/2301.13126) | 전체 |
| [LegalBench: A Collaboratively Built Benchmark for Measuring Legal Reasoning in Large Language Models (Guha et al., 2023, arXiv:2308.11462)](https://arxiv.org/abs/2308.11462) | 전체 |
| [LawBench: Benchmarking Legal Knowledge of Large Language Models (Fei et al., 2023, arXiv:2309.16289)](https://arxiv.org/abs/2309.16289) | 전체 |
| [Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models (Dahl et al., 2024, Journal of Legal Analysis)](https://arxiv.org/abs/2401.01301) | 전체 |
| [A Korean Legal Judgment Prediction Dataset for Insurance Disputes (Kwak 외, 2024, arXiv 2401.14654v1)](https://arxiv.org/abs/2401.14654) | 전체 |
| [Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools (Magesh et al., 2024, arXiv:2405.20362)](https://arxiv.org/abs/2405.20362) | 전체 |
| [Towards Supporting Legal Argumentation with NLP: Is More Data Really All You Need? (Santosh, Ashley, Atkinson, Grabmair; arXiv 2406.10974v2)](https://arxiv.org/abs/2406.10974) | 일부 |
| [CLERC: A Dataset for Legal Case Retrieval and Retrieval-Augmented Analysis Generation (Hou 외, 2024, arXiv:2406.17186)](https://arxiv.org/abs/2406.17186) | 전체 |
| [LegalBench-RAG: A Benchmark for Retrieval-Augmented Generation in the Legal Domain (Pipitone 외, 2024, arXiv:2408.10343)](https://arxiv.org/abs/2408.10343) | 전체 |
| [LexEval: A Comprehensive Chinese Legal Benchmark for Evaluating Large Language Models (Li et al., 2024, NeurIPS 2024 Datasets and Benchmarks)](https://arxiv.org/abs/2409.20288) | 전체 |
| [Developing a Pragmatic Benchmark for Assessing Korean Legal Language Understanding in Large Language Models (Yeeun Kim 외, 2024, arXiv:2410.08731)](https://arxiv.org/abs/2410.08731) | 전체 |
| [LegalAgentBench: Evaluating LLM Agents in Legal Domain (Haitao Li 외, 2024, arXiv:2412.17259)](https://arxiv.org/abs/2412.17259) | 전체 |
| [Taxation Perspectives from Large Language Models: A Case Study on Additional Tax Penalties (Eunkyung Choi 외, 2026, arXiv:2503.03444)](https://arxiv.org/abs/2503.03444) | 전체 |
| [LEXAM: Benchmarking Legal Reasoning on 340 Law Exams (Fan 외, 2026, ICLR 2026)](https://arxiv.org/abs/2505.12864) | 전체 |
| [KoBLEX: Open Legal Question Answering with Multi-hop Reasoning (Lee 외, 2025, arXiv 2509.01324v1)](https://arxiv.org/abs/2509.01324) | 전체 |
| [PRBench: Large-Scale Expert Rubrics for Evaluating High-Stakes Professional Reasoning (Akyürek 외, 2025, arXiv 2511.11562v1)](https://arxiv.org/abs/2511.11562) | 전체 |
| [Evaluating Legal Reasoning Traces with Legal Issue Tree Rubrics (Jinu Lee 외, 2026, arXiv:2512.01020)](https://arxiv.org/abs/2512.01020) | 전체 |
| [Korean Canonical Legal Benchmark: Toward Knowledge-Independent Evaluation of LLMs' Legal Reasoning Capabilities (Oh 외, 2026, EACL short, arXiv 2512.24572v2)](https://arxiv.org/abs/2512.24572) | 전체 |
| [Evaluation of Large Language Models in Legal Applications: Challenges, Methods, and Future Directions (Hu 외; arXiv 2601.15267v1)](https://arxiv.org/abs/2601.15267) | 일부 |
| [PL AW B ENCH: A Rubric-Based Benchmark for Evaluating LLMs in Real-World Legal Practice (Yuzhen Shi 외, 2026, arXiv:2601.16669)](https://arxiv.org/abs/2601.16669) | 전체 |
| [CALRK-Bench: Evaluating Context-Aware Legal Reasoning in Korean Law (JiHyeok Jung 외, 2026, arXiv:2603.26332)](https://arxiv.org/abs/2603.26332) | 전체 |
| [DeonticBench: A Benchmark for Reasoning over Rules (Guangyao Dou 외, 2026, arXiv:2604.04443)](https://arxiv.org/abs/2604.04443) | 전체 |
| [TriBench-Ko: Evaluating LLM Risks in Judicial Workflows (Lee 외, 2026, arXiv 2605.03792v1)](https://arxiv.org/abs/2605.03792) | 전체 |
| [Reasoners or Translators? Contamination-aware Evaluation and Neuro-Symbolic Robustness in Tax Law (Kordjamshidi 외, 2026, arXiv:2605.16052)](https://arxiv.org/abs/2605.16052) | 전체 |
| [Asking For An Old Friend: Diagnosing and Mitigating Temporal Failure Modes in LLM-based Statutory Question Answering (Prior 외, 2026, ICAIL 2026, arXiv 2605.23497v3)](https://arxiv.org/abs/2605.23497) | 전체 |
| [Multi-Legal-Bench: When the Answer Is in the Input. Label Leakage in Legal Benchmarks Built from Court Registries (Ovcharov, 2026, arXiv 2605.29738v3)](https://arxiv.org/abs/2605.29738) | 전체 |
| [LexRubric: A Rubric-Guided Diagnostic Benchmark for Open-Ended Legal Tasks (Chen 외, 2026, arXiv:2606.09389)](https://arxiv.org/abs/2606.09389) | 전체 |
| [Charge as a Construct-Validity Factor in Chinese Legal Case Retrieval: A Cross-Benchmark Audit (Liu 외, 2026, arXiv 2606.12993v2)](https://arxiv.org/abs/2606.12993) | 전체 |
| [DLawBench: Evaluating LLMs Through Multi-Turn Legal Consultation (Zhang 외, 2026, arXiv:2606.13931)](https://arxiv.org/abs/2606.13931) | 전체 |
| [Know Your Limits: On the Faithfulness of LLMs as Solvers and Autoformalizers in Legal Reasoning (Wang 외, 2026, arXiv 2606.16118v2)](https://arxiv.org/abs/2606.16118) | 전체 |
| [Who Checks the Citations? Benchmarking Legal Hallucination Detection (Patty Liu 외, 2026, arXiv:2606.21155)](https://arxiv.org/abs/2606.21155) | 전체 |
| [Legal Reasoning Is Not Lawyering: Rethinking Legal Benchmarks for Pro Se Access to Justice (Lou, Shin, 2026, ICML 2026 AI4Law Workshop, arXiv 2606.23716v1)](https://arxiv.org/abs/2606.23716) | 전체 |
| [Shortcut Learning in Legal Judgment Prediction: Empirical Evidence from the UK Employment Tribunal (Watson 외, 2026, arXiv 2607.04261)](https://arxiv.org/abs/2607.04261) | 전체 |
| [Do Small Models Use the Law You Give Them? Context-Injected Fine-Tuning for Legal QA in Bangladesh (Mahadi 외, 2026, arXiv 2607.23446v1)](https://arxiv.org/abs/2607.23446) | 전체 |
| [CrossLex: A Source-Grounded Benchmark for Cross-Jurisdictional Legal Reasoning in Large Language Models (Yang 외, 2026, arXiv:2608.01292)](https://arxiv.org/abs/2608.01292) | 전체 |
| [Knowing the Form, Not the Function: Automatically Auditing Answer-Authority Decoupling in Legal Benchmarks (Liao, 2026, arXiv 2608.02621v1)](https://arxiv.org/abs/2608.02621) | 전체 |
| [LexKairos: Benchmarking Legal Temporal Capabilities in LLMs (Li 외, 2026, arXiv 2608.09106v2)](https://arxiv.org/abs/2608.09106) | 전체 |
| [Temporal Misgrounding in Legal RAG: A Versioned-Corpus Benchmark for French Tax Law (FiscalQA Pro) (Cymbler 외, 2026, arXiv 2608.09393, ICML 2026 Workshop AI4Law)](https://arxiv.org/abs/2608.09393) | 전체 |
| [When Do LLMs Apply the Wrong Law? Diagnosing LLM Failures in Temporal Legal Reasoning (Yiqian Huang 외, 2026, arXiv:2608.14610)](https://arxiv.org/abs/2608.14610) | 전체 |
| [Gated Against One Model, Open to the Next: Option-Only Solvability in Legal Multiple-Choice Benchmarks (Ovcharov, 2026, arXiv 2608.15428v2)](https://arxiv.org/abs/2608.15428) | 전체 |
| [InsufficiencyBench: Evaluating LLM legal advice on underspecified user queries (Vincent 외, 2026, arXiv 2608.20220v1)](https://arxiv.org/abs/2608.20220) | 전체 |
| [LexAgentHallu: A Hierarchical Benchmark for Profiling Hallucinations in Legal Agents (Zhou 외, 2026, arXiv:2609.09754)](https://arxiv.org/abs/2609.09754) | 전체 |
| [Legal Research Bench: Measuring End-to-End Reliability in Long-Horizon Legal Research Agents (Katrina Drozdov 외, 2026, AI Measurement Science Workshop at COLM 2026)](https://arxiv.org/abs/2610.00609) | 전체 |
| [SoK: Grading Open-Text Legal Answers, from Law School Exams to Trustworthy Rubric Judges (Nagl, 2026, arXiv 2610.19992v2)](https://arxiv.org/abs/2610.19992) | 전체 |
| [norregel: a preregistered benchmark of dated numeric values in Norwegian law (Eirik Botten Nicolaysen, 2026, arXiv:2610.29207)](https://arxiv.org/abs/2610.29207) | 전체 |
| [NitiBench+: A Temporal Thai Legal Question Answering Benchmark Across 17 Domains (Akarajaradwong 외, 2026, arXiv 2611.03576v3)](https://arxiv.org/abs/2611.03576) | 전체 |
| [Grading Executable Legal Rules Against Independent Records: Transitional Provisions and Korean SME Status (Jinhyung Bae, 2026, arXiv:2611.24055)](https://arxiv.org/abs/2611.24055) | 전체 |
| [LEGALSCOPE: Measuring Exam-to-Case Transfer in LLM Legal Reasoning (Wang 외, 2026, arXiv:2611.35671)](https://arxiv.org/abs/2611.35671) | 전체 |
| [Predicting judicial decisions of the European Court of Human Rights: a Natural Language Processing perspective (Aletras 외, 2016, PeerJ Computer Science 2:e93)](https://doi.org/10.7717/peerj-cs.93) | 전체 |
| [The COLIEE 2025 Competition on Legal Information Extraction and Entailment: Overview, Discussion, and Dataset Expansion (Goebel 외, 2026, The Review of Socionetwork Strategies 20:183-213)](https://doi.org/10.1007/s12626-026-00199-9) | 전체 |
| [Imported or Induced? Three Design Artifacts That Manufacture Real-World Knowledge Import in Fictional-Domain Evaluation (Tao An, 2026)](https://doi.org/10.5281/zenodo.23718960) | 일부 |
| [KoLEG: On-the-Fly Korean Legal Knowledge Editing with Continuous Retrieval (Seo 외, 2025, Findings of EMNLP 2025, pp. 9191-9217)](https://aclanthology.org/2025.findings-emnlp.489/) | 전체 |
| [KoLegalQA: A Korean Legal QA Dataset for Trustworthy and Explanation-Grounded Legal AI (Lee 외, 2026, TrustNLP 2026 Workshop, pp. 240-255)](https://aclanthology.org/2026.trustnlp-main.13/) | 전체 |
| [LawShift: Benchmarking Legal Judgment Prediction Under Statute Shifts (Han 외, 2025, NeurIPS 2025 Datasets and Benchmarks)](https://proceedings.neurips.cc/paper_files/paper/2025/file/adf82a0a1d52d93961476458b9566a2b-Paper-Datasets_and_Benchmarks_Track.pdf) | 전체 |
| [Legal Judgment Prediction: A Reflection on the State of the Art (Feng, Li, Ng, 2026, ACL 2026 Long Papers 45254-45273)](https://aclanthology.org/2026.acl-long.2098/) | 전체 |
| [Re-evaluating GPT-4's bar exam performance (Martínez, 2024 온라인 공개, Artificial Intelligence and Law 33:581-604, 2025)](https://doi.org/10.1007/s10506-024-09396-9) | 전체 |
| [Legal Judgment Prediction: If You Are Going to Do It, Do It Right (Medvedeva, McBride, 2023, NLLP Workshop, 73~84쪽)](https://aclanthology.org/2023.nllp-1.9/) | 전체 |
| [Using Differences in State Law to Test Whether LLMs Reason or Remember (Colin Doyle 외, 2026, ICML 2026 / PMLR 356)](https://proceedings.mlr.press/v356/doyle26a.html) | 전체 |
| [Sycophants in the Courtroom: Are LLMs Fragile to Juridical Authority and Evolving Legal Standards? (Lorenzo Molfetta 외, 2026, ACL 2026)](https://aclanthology.org/2026.acl-long.497/) | 전체 |

## 부록 C. 세는 방법

동향은 arXiv와 NLLP 논문집에서 모은 논문으로 세며, 제목과 초록을 기준으로 법률 평가 논문을 가려냈습니다. arXiv 검색식 29개와 NLLP 2025, 2026 논문집에서 모은 861편으로 동향을 셉니다. 2026년 편수는 12월 31일까지 공개된 논문입니다. 이 가운데 법 관련 낱말이 있는 827편을 제목과 초록으로 분류했습니다. 80편을 뽑아 초록을 직접 읽어 분류를 검사했고, 벤치마크로 표시된 40편 가운데 3편이 틀렸고 그 뒤 25편을 뺐습니다. 이렇게 뺀 뒤에 법률을 평가하는 자료나 과제를 새로 내놓은 308편이 남았습니다.

나라별 순위와 채점 방법의 비율은 초록만으로 알 수 없는 논문이 많아 싣지 않았습니다.

빈칸 지도는 arXiv에서 네 차례 검색하고 한국 연구는 KCI와 RISS도 살폈습니다.
