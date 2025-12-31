import RestoLogo from "./restoImg.png";

class HomePage{
    constructor(){
        this.heading = "One";
        this.content = "This is Valhalla on Earth, come join us and feast with the gods.";
        this.img = RestoLogo;
    }

    createPage(){
        const content = document.createElement("div");
        const heading = document.createElement("h1");
        heading.textContent = this.heading;
        const desc = document.createElement("p");
        desc.textContent = this.content;
        const img = document.createElement("img");
        img.src = this.img;

        content.append(heading, desc, img);
        return content;
    }

}

export default HomePage;