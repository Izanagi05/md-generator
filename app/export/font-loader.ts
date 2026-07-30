import regularFontUrl from '~/assets/fonts/Inter-Regular.ttf'
import boldFontUrl from '~/assets/fonts/Inter-Bold.ttf'


let fonts:any[]|null=null


export async function loadFonts(){


if(fonts)
return fonts



const regular =
await fetch(regularFontUrl)
.then(r=>r.arrayBuffer())


const bold =
await fetch(boldFontUrl)
.then(r=>r.arrayBuffer())



fonts=[

{
name:'Inter',
data:regular,
weight:400
},

{
name:'Inter',
data:bold,
weight:700
}

]


return fonts

}