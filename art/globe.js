// A desk globe map drawn from rough coastlines, so there is no map image to download.
import { CanvasTexture, SRGBColorSpace } from 'three';

const LAND = `-168 66 -156 71 -128 70 -110 68 -95 69 -82 67 -85 62 -94 59 -92 57 -82 55 -79 51 -77 57 -77 62 -70 61 -64 58 -56 52 -60 50 -66 49 -65 45 -70 43 -74 40 -76 35 -81 31 -80 25 -83 29 -90 29 -97 27 -97 21 -91 18 -87 21 -88 16 -83 14 -83 9 -78 9 -80 7 -86 11 -95 15 -105 20 -113 31 -115 30 -110 23 -117 33 -124 40 -124 48 -134 57 -146 60 -158 57 -164 54 -158 59 -165 61
-80 73 -68 70 -62 66 -66 62 -74 65 -85 70|-90 77 -75 78 -62 82 -80 83 -95 80|-117 72 -105 73 -102 69 -115 69|-55 82 -25 83 -20 75 -25 70 -40 65 -44 60 -50 62 -54 70 -68 76
-78 9 -72 12 -62 10 -52 5 -50 0 -44 -2 -35 -6 -39 -15 -41 -22 -48 -26 -53 -33 -58 -35 -62 -39 -65 -42 -66 -47 -69 -52 -69 -55 -74 -52 -75 -45 -73 -37 -70 -20 -76 -14 -81 -5 -80 1
-6 36 10 37 11 33 20 31 32 31 35 27 37 21 43 12 51 12 48 5 41 -2 39 -7 40 -15 35 -20 35 -25 32 -29 26 -34 18 -34 14 -23 12 -16 13 -8 9 -1 9 4 4 6 -8 4 -13 8 -17 15 -16 22 -10 30|49 -12 50 -16 47 -25 44 -24 44 -17
-9 37 -9 43 -1 43 -1 46 -5 48 2 51 8 54 8 57 11 56 12 54 20 54 22 57 24 59 30 60 22 60 21 63 25 65 22 66 17 61 18 59 14 55 10 59 5 59 5 62 14 68 26 71 40 67 34 66 38 64 44 66 54 68 68 68 72 73 80 73 104 77 113 74 130 71 140 73 160 70 180 69 178 63 170 60 163 59 162 55 157 51 156 57 163 62 155 59 142 59 135 54 141 52 140 48 132 43 128 39 129 35 126 35 125 39 121 40 118 39 122 37 119 35 122 30 120 26 114 22 108 21 106 19 109 13 107 10 105 9 101 13 99 10 103 5 103 1 101 3 98 8 98 16 94 16 91 22 87 21 80 15 80 10 77 8 73 17 72 21 67 25 57 27 51 28 48 30 50 27 51 24 56 26 60 22 55 17 43 13 39 21 35 28 35 33 36 36 27 37 26 40 30 41 41 41 37 45 30 46 28 43 23 40 23 37 20 40 13 45 18 40 16 38 10 44 3 43 0 39 -5 36
-5 50 1 51 0 53 -2 56 -3 58 -6 58 -5 55 -3 54 -5 52|-10 52 -6 52 -6 55 -9 54|-24 65 -18 66 -14 65 -19 63|130 31 135 34 140 35 142 40 145 43 141 45 140 41 136 36 131 34|80 9 82 7 80 6
95 5 104 -3 106 -6 100 -1|105 -6 114 -8 106 -7.5|109 1 117 7 119 5 116 -4 110 -3|120 1 125 1 121 -5 119 -3|131 -1 141 -3 150 -10 143 -9 138 -8|120 18 122 17 126 7 122 7
114 -22 122 -18 130 -12 136 -12 136 -15 140 -17 142 -11 146 -19 153 -26 150 -37 144 -38 138 -35 131 -31 124 -33 115 -34|145 -41 148 -41 147 -43|173 -35 178 -38 175 -41|173 -41 171 -44 167 -46 170 -43
-180 -76 -150 -76 -100 -73 -62 -65 -60 -75 -20 -73 20 -69 80 -67 140 -66 170 -72 180 -76 180 -90 -180 -90`.split(/[\n|]/).map(s => s.split(' ').map(Number));

export function atlas() {
  const c = document.createElement('canvas'), pen = c.getContext('2d'), w = c.width = 1024, h = c.height = 512;
  const sea = pen.createLinearGradient(0, 0, 0, h);
  sea.addColorStop(0, '#4f63ad'); sea.addColorStop(.5, '#2f3d8c'); sea.addColorStop(1, '#4f63ad');
  pen.fillStyle = sea; pen.fillRect(0, 0, w, h);
  const trace = list => {
    pen.beginPath();
    for (let i = 0; i < list.length; i += 2) pen.lineTo((list[i] + 180) / 360 * w, (90 - list[i + 1]) / 180 * h);
    pen.closePath();
  };
  pen.lineJoin = 'round';
  // Shallow water, then land, then the drier inland tones
  for (const [line, color] of [[13, '#5d76bd55'], [6, '#7f97cf66']]) for (const l of LAND) { trace(l); pen.lineWidth = line; pen.strokeStyle = color; pen.stroke(); }
  for (const l of LAND) { trace(l); pen.fillStyle = '#cbb98a'; pen.fill(); pen.lineWidth = 2.5; pen.strokeStyle = '#9d8550'; pen.stroke(); }
  trace([50, 45, 53, 45, 54, 37, 49, 38]); pen.fillStyle = '#5d76bd'; pen.fill();
  pen.globalCompositeOperation = 'source-atop';
  for (const l of LAND) {
    pen.save(); trace(l); pen.clip();
    for (const [lon, lat, r, color] of [[-60, -5, 70, '#6f8f55'], [22, 0, 62, '#6f8f55'], [110, 5, 70, '#6f8f55'], [-80, 40, 60, '#8fa066'], [95, 60, 150, '#90a272'], [-105, 58, 90, '#90a272'], [10, 22, 80, '#dcb877'], [48, 24, 50, '#dcb877'], [133, -25, 50, '#d9a266'], [78, 20, 32, '#93a262'], [-40, 75, 70, '#eeeae0'], [0, -85, 600, '#eeeae0']]) {
      const x = (lon + 180) / 360 * w, y = (90 - lat) / 180 * h, g = pen.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color); g.addColorStop(1, color + '00');
      pen.fillStyle = g; pen.fillRect(x - r, y - r, r * 2, r * 2);
    }
    pen.restore();
  }
  pen.strokeStyle = '#f2e6c433'; pen.lineWidth = 1.2;
  for (let i = 0; i <= 12; i++) { pen.beginPath(); pen.moveTo(i * w / 12, 0); pen.lineTo(i * w / 12, h); pen.stroke(); }
  for (let i = 1; i < 6; i++) { pen.beginPath(); pen.moveTo(0, i * h / 6); pen.lineTo(w, i * h / 6); pen.stroke(); }
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
