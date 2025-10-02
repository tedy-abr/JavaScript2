import "./style.css";
import { Navbar } from "./components/navbar.js";

const header = document.getElementById("header");

if (header) {
  header.innerHTML = Navbar();
}
