import{readdirSync as D,readFileSync as R,writeFileSync as W}from"fs"
const i=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output",f=D(i)[0]
const S=R(i+"/"+f,"utf8").split("\n")
S[S.length-1]||S.pop()
const g=s=>s.replace(/\d+/g,m=>"0"+String.fromCharCode((m=m.replace(/^0+/,"")||"0").length)+m)
const K=S.map(s=>g(s.split("\t")[1]||""))
W(o+"/"+f.slice(0,-2)+"out",[...S.keys()].sort((x,y)=>(K[x]>K[y])-(K[x]<K[y])).map(j=>S[j]+"\n").join(""))
