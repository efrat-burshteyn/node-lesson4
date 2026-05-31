import colors from "colors";
import fs from "fs/promises";
colors.setTheme({
    theme: ['green','underline']
})
const read = async()=>{
    try{
       let product= await fs.readFile("products.txt","utf8");
       product=product.split('\n');
        console.log(product[0].red);
        console.log(product[1].blue);
        console.log(product[2].yellow);
        console.log(product[3].green);
        console.log(product[4].magenta);
    }
    catch(error){
        console.log(error);
    }
}
read();