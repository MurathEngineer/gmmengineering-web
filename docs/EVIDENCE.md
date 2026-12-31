# Evidence for published metrics

Checked on 2026-12-31 against this repository and [MurathEngineer/rsna](https://github.com/MurathEngineer/rsna) at commit `05fe250`. No model was retrained for this check. Page wording refers to the files in this repository; the live MR4I portal is a different version.

- **Recorded**: the number is in a result file written by a run.
- **Stated**: the number appears in a document or page, and no result file here contains it.
- **Reproducible**: a third party can rerun it from public code and data.

## MR4I / RSNA Knee MRI

| Claim | Status | Source and notes |
|---|---|---|
| 4,407 studies | Stated | Paper, EDA document and `scripts/run_full_eda.py` in `rsna`. The script counts it from the competition data, which must be downloaded from Kaggle |
| 819,076 slices | Stated | EDA document in `rsna`. The script comment says about 818k; its output file `eda_stats.json` is not published |
| 58 gold-label studies | Recorded | `manifest.json`: `n_gold: 58` |
| 0.7246 Gold-AUC (V61.5) | Recorded | `manifest.json`, `calibrated_final_metrics` |
| 0.5491 baseline (V61.0) | Recorded | `ablation.json` |
| 0.7337 Gold-AUC (V62.0 ring) | Recorded | `v62_summary.json`, `best_demo_metrics` |
| "33-CV" | Recorded | `v62_summary.json`: `n_cv_units: 33`. It means 33 model units, **not** 33 folds. The outer validation has 5 folds |
| Swin-T +0.0311 | Recorded | `v62_summary.json`: 0.6662 to 0.6973 |
| ROI +0.0198 | Recorded | `v62_summary.json`: 0.7001 to 0.7199 |
| MCL +0.1157 | Recorded | `v62_summary.json`. In the same comparison ACL fell by 0.0258 and Fracture by 0.0305 |
| Grad-CAM focus 0.6005 | Recorded | `manifest.json` |
| Seriation r = 0.862 | Stated | Paper in `rsna`: 0.5283 to 0.8617, measured on 30 series |

### How to read the 0.7337 result

- **It was not trained on 4,407 studies.** The run uses 58 gold studies plus 200 sampled others, 258 in total. Only the 5x5 hub correlation matrix uses all 4,407, and it is computed from soft labels, not from model output.
- **A simpler method scored higher.** In the same file, a flat average of the 33 units has Gold-AUC **0.7378**; the ring has **0.7337**. The file does not show that the ring structure helps.
- **It is a small sample.** The score rests on 58 studies and no confidence interval is published. Differences of about 0.01 may be noise.
- **It is internal validation.** It is not a Kaggle leaderboard score and not a clinical result. The Kaggle V62.0 notebook in `rsna` is a different, end-to-end model, so their scores are not comparable.
- **Earlier early stopping used the scored fold.** The `rsna` README says scores reported before that fix must be reproduced again.

### Rerunning it

Partly reproducible. The code is public, but the run needs the Kaggle competition data, a first-place soft-label file and cached features under fixed Windows paths:

```bash
git clone https://github.com/MurathEngineer/rsna.git
cd rsna
pip install -r requirements.txt
python scripts/run_v62_hierarchical_chain_demo.py   # needs the data described in the rsna README
```

Read the recorded values without any data:

```bash
python3 - <<'PY'
import json
s = json.load(open("dist/poweredby/subu/v62_summary.json"))
for row in s["closed_loop_ledger"]:
    print(row["loop"], row["gold_auc"], row["log_loss"])
PY
```

## VNS simulation

| Claim | Status | Notes |
|---|---|---|
| Peak SAR 2.7 vs 4.8 W/kg (43.8% lower) | Stated | In page text and `dist/assets/vns/vns-fig5-sar-thermal.png`. The arithmetic is right: (4.8 - 2.7) / 4.8 = 43.75% |
| `p < 0.001` for that difference | **Unsupported here** | No sample, test or data is given |
| Thermal rise +0.82 °C in 60 minutes | Stated | Same figure |
| Targeting ±0.4 mm, latency under 1.2 ms | **Unsupported here** | No measurement, code or data |

These are simulation results from a manuscript that is not included. They cannot be reproduced from this repository.

## Page wording that goes beyond the evidence

| Page | Wording | Issue |
|---|---|---|
| `/poweredby/subu/` | "live ConvNeXt Grad-CAM" | True only when the FastAPI backend is online |
| `/poweredby/subu/`, `/demo/` | 4,407 studies shown beside 0.7337 | Reads as one experiment; the score comes from 258 studies |
| `/demo/#ape` | 88% progress, 96% predictability | Static text without a data source |
| `/services/` | "Production clinical vision" | The MR4I portal calls itself an experimental research model |

The page texts were left unchanged; changing them is the owner's decision.
