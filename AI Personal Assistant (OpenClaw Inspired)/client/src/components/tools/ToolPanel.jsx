export default function ToolPanel({tool}){

if(!tool) return null

return(

<div className="bg-purple-900/30 border border-purple-600 p-3 rounded-lg mt-2">

<p className="text-purple-400 text-sm">

Tool executed: {tool}

</p>

</div>

)

}