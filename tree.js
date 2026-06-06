
            //space     //stars     //i       //j
//    *         3           1        0         0
//   ***        2           3        1         0 , 1
//  *****       1           5        2         0 , 1 , 2
// *******      0           7        3         0 , 1 , 2 , 3 ----> j <= i


//-------------------------------------TYPE 1 (Nested Loop)---------------------------------------------------

var line = 5;                             
for (var i = 0; i < line; i++) {         
    var text = "";                       
// Every time a new line starts, we create an empty string


    for (var s = 0; s < (line -i -1); s++){
        text += " ";      //👆🏻 reverse
          // 👆🏻 ---> text = text + "*" ----> if you use (( text ="*" )); The previous line is cleared, leaving only one star

    }


    for (var j = 0; j < (2 * i + 1); j++) {     
        text += "*";
    }
    console.log(text);
}
//-----------------------------------TYPE 2 (String repetition pattern)--------------------------------------------------

for (var i = 0; i < 5; i++) {

    console.log((" ".repeat(-1 * i +4 )),("*".repeat(2 * i + 1)));
};


