import "./styles.css";
import { default as HomePage } from "./homePage.js";
console.log("hello");

content = document.querySelector("#content");
home = new HomePage();
content.appendChild(home.createPage());