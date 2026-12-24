import { readFileSync } from "node:fs";
import Lab from "./Lab.jsx";
const sources = [
  readFileSync(process.cwd() + "/app/lab/Magnetic.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Tilt.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Field.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Loader.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Dock.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Product.jsx", "utf8"),
  readFileSync(process.cwd() + "/app/lab/Spotlight.jsx", "utf8"),
];
export default function Playground({ children }) {
  return <Lab sources={sources}>{children}</Lab>;
}
