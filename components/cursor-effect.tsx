"use client"

import { useEffect, useState, useRef } from "react"

export function CursorEffect() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    window.addEventListener("mousemove", updateMousePosition)

    // Добавляем обработчики для интерактивных элементов
    const interactiveElements = document.querySelectorAll("a, button, input, select, textarea, [role='button']")
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [])

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${mousePosition.x - 16}px, ${mousePosition.y - 16}px)`
    }
  }, [mousePosition])

  return (
    <>
      {/* Основной курсор */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-all duration-200 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ width: "32px", height: "32px" }}
      >
        <div
          className={`absolute inset-0 rounded-full transition-all duration-300 ease-out ${
            isHovering
              ? "bg-accent/40 scale-150 backdrop-blur-sm"
              : "bg-accent/20 scale-100"
          }`}
          style={{
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)",
          }}
        />
      </div>

      {/* Точка в центре */}
      <div
        className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-all duration-100 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
          width: "4px",
          height: "4px",
        }}
      >
        <div className="w-full h-full rounded-full bg-accent" />
      </div>
    </>
  )
}
