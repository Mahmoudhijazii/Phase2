function CorrectBracket(text){
    const stack = [];
    let top = -1;
    function stackIsEmpty(){
        return top === -1;// stack is empty
    }

    function stackPush(ch){
        top +=1;
        stack[top] = ch;
    }

    function stackPop(){
        if(top === -1) return undefined;
        const val = stack[top];
        top -=1;
        return val;
    }
    function stackPeek(){
        return top === -1 ? undefined : stack[top];
    }

    // Checking if the Brackets Match

    const match = { 
        ')':'(',
        '}':'{',
        ']':'[',
    };

    function isOpen(c){
        return c === '(' || c === '{'|| c === '[';
    }
    function isClose(c){
        return c === ')'|| c === '}' || c === ']';
    }
    for(let i = 0; i< text.length;i++){
        const ch = text[i];
        
        if (isOpen(ch)){
            stackPush(ch);
        }
        else if(isClose(ch)){
            if(stackIsEmpty()){
                return false;
            }
            const expectedOpen = match[ch];
            const actualOpen = stackPeek();
            if(actualOpen !== expectedOpen){
                return false;
                
            }
            stackPop();
        }
        
    }
    return stackIsEmpty();
}
console.log(CorrectBracket("[]"));
console.log(CorrectBracket("[{}]"));
console.log(CorrectBracket("Hello world"));