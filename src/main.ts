import "./style.css";
import { WebGLRenderer } from "./web-gl-renderer";

const canvas = document.querySelector<HTMLCanvasElement>("#canvas")!;
new WebGLRenderer(canvas);
