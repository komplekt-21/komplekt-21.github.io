import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import XYZ from "ol/source/XYZ";
import VectorSource from "ol/source/Vector";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { fromLonLat } from "ol/proj";
import { Circle as CircleStyle, Fill, Stroke, Style } from "ol/style";
import Zoom from "ol/control/Zoom";
import { defaults as defaultInteractions } from "ol/interaction";
import "ol/ol.css";

const YANDEX_TILES_KEY = "05c8cdf1-08fd-4220-84d4-b48cbebc96f6";
const YANDEX_TILES_URL = "https://tiles.api-maps.yandex.ru/v1/tiles/";
const OFFICE_LON = 45.9690079;
const OFFICE_LAT = 51.5886233;
const OFFICE_ZOOM = 16;

function brandColor() {
  return (
    getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() ||
    "#3c68c7"
  );
}

function normalizeTileAxis(value, z) {
  const extent = 1 << z;
  return ((value % extent) + extent) % extent;
}

function yandexTileUrl(tileCoord) {
  const z = tileCoord[0];
  const x = normalizeTileAxis(tileCoord[1], z);
  const y = normalizeTileAxis(tileCoord[2], z);
  const hiDpi = window.devicePixelRatio >= 1.5;
  const params = new URLSearchParams({
    apikey: YANDEX_TILES_KEY,
    lang: "ru_RU",
    l: "map",
    projection: "web_mercator",
    x: String(x),
    y: String(y),
    z: String(z),
  });
  if (hiDpi) params.set("scale", "2");
  return `${YANDEX_TILES_URL}?${params}`;
}

function createMap(target) {
  const hiDpi = window.devicePixelRatio >= 1.5;
  const office = fromLonLat([OFFICE_LON, OFFICE_LAT]);
  const marker = new Feature(new Point(office));
  marker.setStyle(
    new Style({
      image: new CircleStyle({
        radius: 9,
        fill: new Fill({ color: brandColor() }),
        stroke: new Stroke({ color: "#ffffff", width: 3 }),
      }),
    })
  );

  const map = new Map({
    target,
    controls: [new Zoom()],
    interactions: defaultInteractions({ mouseWheelZoom: false }),
    layers: [
      new TileLayer({
        source: new XYZ({
          tileUrlFunction: yandexTileUrl,
          tilePixelRatio: hiDpi ? 2 : 1,
        }),
      }),
      new VectorLayer({
        source: new VectorSource({ features: [marker] }),
      }),
    ],
    view: new View({
      center: office,
      zoom: OFFICE_ZOOM,
      minZoom: 10,
      maxZoom: 18,
      constrainRotation: true,
    }),
  });

  return map;
}

function bindMapResize(map, target) {
  const frame = target.closest(".contact-map__frame") ?? target;
  const sync = () => {
    map.updateSize();
  };
  sync();
  requestAnimationFrame(sync);
  window.setTimeout(sync, 120);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(sync);
    observer.observe(frame);
  } else {
    window.addEventListener("resize", sync);
  }
}

export function initContactMap(target) {
  if (!target || target.dataset.mapReady === "true") return;
  target.dataset.mapReady = "true";
  const map = createMap(target);
  bindMapResize(map, target);
}
