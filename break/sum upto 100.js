/* 
Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
*/
let sum=1;
let i=1;
while(i<100)
{
    sum=sum+i;
    if(sum===i)
    {
        break;
    }
    console.log("without 100: ",i);
    i++;

}