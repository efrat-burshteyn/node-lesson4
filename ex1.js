import leftPad from "left-pad";
import {titleCase} from "title-case";
import fs from "fs/promises";

const print = async ()=>{
    let text="";
    for (let i=1;i<=15;i++) {
    let temp= leftPad("hello world",i+11);
      if(i%2!=0){
       temp= titleCase(temp);
    }
    console.log(temp);
    text+=temp+"\n";
}
try{
    fs.writeFile("t1.txt",text,"utf8");
}
catch(error){
    console.log(error);
}
};
print();

