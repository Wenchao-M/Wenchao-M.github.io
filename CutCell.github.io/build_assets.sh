#!/bin/bash
# Regenerates web assets in static/ from the LaTeX source figures and the raw video.
# Requires macOS built-ins only: qlmanage (PDF rasterization), sips, avconvert.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
# The LaTeX sources live outside this website repo. Override with FIG=/path/to/figures.
FIG="${FIG:-$HERE/../../cutcell/Geodesic_Cut_Cell_Skinning_SIGGRAPH_ASIA/figures}"
OUT="$HERE/static/images"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

if [ ! -d "$FIG" ]; then
  echo "figure source not found: $FIG" >&2
  echo "re-run as:  FIG=/path/to/figures $0" >&2
  exit 1
fi

mkdir -p "$OUT"

# PDF diagrams and charts: rasterize with Quick Look, keep as PNG (line art).
pdf_figures=(
  "semantic_weights:motivation"
  "cutCellGraph_3D:graph_anatomy"
  "raySegments_full:ray_segments"
  "distanceInit:distance_init"
  "cutcell_dis:vs_voxel_binding"
  "cage_compare:vs_cage"
  "graph_construction_hr2:vs_volumetric_meshing"
  "geodesics_dis:runtime_geodesics"
  "runtime_breakdown:runtime_breakdown"
  "graph_time:runtime_graph"
  "running_time:runtime_prior"
  "Robust_analyze:robustness"
  "animation_compare_rignet:anim_rignet"
  "animation_compare_unirig:anim_unirig"
)

for entry in "${pdf_figures[@]}"; do
  src="${entry%%:*}"
  dst="${entry##*:}"
  qlmanage -t -s 2200 -o "$TMP" "$FIG/$src.pdf" >/dev/null 2>&1
  sips -Z 1700 "$TMP/$src.pdf.png" --out "$OUT/$dst.png" >/dev/null 2>&1
  echo "png  $dst.png  $(du -h "$OUT/$dst.png" | cut -f1)"
done

# Rendered galleries and comparisons: downscale to JPEG, they are photographic.
png_figures=(
  "teaser:teaser:2000"
  "cutCellGraphGallery:graph_gallery:1700"
  "cutcell_skin_gallery:prior_gallery:1700"
  "GVB_Comp:vs_gvb_plots:1700"
  "qual_rignet:qual_rignet:1500"
  "qual_unirig:qual_unirig:1500"
  "qual_puppeteer:qual_puppeteer:1500"
  "animation_compare_puppeteer:anim_puppeteer:1400"
)

for entry in "${png_figures[@]}"; do
  IFS=':' read -r src dst width <<< "$entry"
  sips -Z "$width" -s format jpeg -s formatOptions 88 "$FIG/$src.png" --out "$OUT/$dst.jpg" >/dev/null 2>&1
  echo "jpg  $dst.jpg  $(du -h "$OUT/$dst.jpg" | cut -f1)"
done

echo
echo "Total: $(du -sh "$OUT" | cut -f1)"
