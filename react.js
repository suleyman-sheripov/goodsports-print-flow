// The static board stays usable while the React Flow bundle loads.
(()=>{
const RF=window.ReactFlow, R=window.React
if(!RF||!R||!window.ReactDOM||!(RF.ReactFlow||RF.default))return
const h=R.createElement, nodes=allParts.map(n=>({id:n.id,position:{x:n.x,y:n.y},type:'screen',data:n,style:{width:n.w,pointerEvents:n.id.startsWith('title')?'none':'auto'}}))
const nodeTypes={screen:({data})=>h('div',{dangerouslySetInnerHTML:{__html:data.html}})}
class Recovery extends R.Component{
constructor(props){super(props);this.state={fail:false}}
static getDerivedStateFromError(){return {fail:true}}
componentDidCatch(){engine=null;nativeBoard()}
render(){return this.state.fail?null:this.props.children}}
const app=h(RF.ReactFlow||RF.default,{nodes,nodeTypes,edges:[],minZoom:.15,maxZoom:2.25,defaultViewport:v,nodesDraggable:false,nodesConnectable:false,elementsSelectable:false,nodesFocusable:false,panOnDrag:true,preventScrolling:true,zoomOnDoubleClick:false,onInit:api=>{engine=api;board.classList.add('ready');home()},onMove:(_,p)=>paint(p)})
ReactDOM.createRoot(board).render(h(Recovery,null,app))
})()
