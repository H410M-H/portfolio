"use client"
import { Component, Suspense, useEffect, useState, type ReactNode } from "react"
import { Canvas } from "@react-three/fiber"

class Boundary extends Component<{children:ReactNode;fallback:ReactNode},{err:boolean}> {
  state={err:false}
  static getDerivedStateFromError(){return{err:true}}
  componentDidCatch(){/* WebGL/HDR failure must never crash page */}
  render(){return this.state.err?this.props.fallback:this.props.children}
}
/** WebGL that can fail safely. desktopOnly canvases render gradient on mobile/low-memory. */
export default function SafeCanvas({children,desktopOnly=false,className=""}:{children:ReactNode;desktopOnly?:boolean;className?:string}){
  const [ok,setOk]=useState(false)
  useEffect(()=>{
    const mobile=window.innerWidth<768
    const mem=(navigator as any).deviceMemory as number|undefined
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setOk(!reduced && !(desktopOnly&&(mobile||(mem!==undefined&&mem<=4))))
  },[desktopOnly])
  const fallback=<div aria-hidden className={`h-full w-full bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-transparent ${className}`}/>
  if(!ok) return fallback
  return <Boundary fallback={fallback}><Suspense fallback={fallback}>
    <Canvas dpr={[1,1.5]} gl={{antialias:false,powerPreference:"low-power",failIfMajorPerformanceCaveat:false}} camera={{position:[0,0,3],fov:60}}>{children}</Canvas>
  </Suspense></Boundary>
}
