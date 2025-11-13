export class Book{
    titles;
    authors;
    genes;
    constructor(title,author,gene){
        this.titles=title;
        this.authors=author;
        this.genes=gene;
    }

    displayDetails(){
        console.log(`Title:${this.titles},Author:${this.authors},Genre:${this.genes}`);
    }

    // changeGener(newGenere){
    //     this.genes=newGenere;
    //     console.log(`Genre updated changed to ${this.genes}`);
    // }
}