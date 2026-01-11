"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("programming")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      id: "programming",
      name: "Programming & Libraries",
      skills: [
        { name: "Python", icon: "/skills/python.svg" },
        { name: "R Studio", icon: "/skills/r-lang.svg" },
        { name: "SQL", icon: "/skills/sql.svg" },
        { name: "Pandas", icon: "/skills/pandas.svg" },
        { name: "NumPy", icon: "/skills/numpy.svg" },
        { name: "TensorFlow", icon: "/skills/tensorflow.png" },
        { name: "Keras", icon: "/skills/keras.png" },
        { name: "PyTorch", icon: "/skills/pytorch.png" },
        { name: "Scikit-learn", icon: "/skills/scikit-learn.png" },
        { name: "Statsmodel", icon: "/skills/statsmodel.png" },
        { name: "Dash", icon: "/skills/dash.png" },
      ],
    },
    {
      id: "data",
      name: "Data & Analytics",
      skills: [
        { name: "MS Excel", icon: "/skills/excel.png" },
        { name: "Tableau", icon: "/skills/tableau.png" },
        { name: "Power BI", icon: "/skills/power-bi.png" },
        { name: "QGIS", icon: "/skills/qgis.png" },
        { name: "ArcGIS", icon: "/skills/arcgis.png" },
        { name: "Google Analytics", icon: "/skills/google-analytics.png" },
        { name: "Matplotlib", icon: "/skills/matplotlib.png" },
        { name: "Seaborn", icon: "/skills/seaborn.png" },
        { name: "Plotly", icon: "/skills/plotly.png" },
      ],
    },
    {
      id: "tools",
      name: "Finance Tools & Certifications",
      skills: [
        { name: "FactSet", icon: "/skills/factset.png" },
        { name: "Bloomberg", icon: "/skills/bloomberg.png" },
        { name: "Morningstar", icon: "/skills/morningstar.png" },
        { name: "Barra Risk Models", icon: "/skills/barra.png" },
        { name: "Brinson Attribution", icon: "/skills/brinson.png" },
        { name: "Docker", icon: "/skills/docker.png" },
        { name: "MS Azure", icon: "/skills/azure.png" },
        { name: "SIE Certification", icon: "/skills/sie.png" },
        { name: "BMC Certification", icon: "/skills/bmc.png" },
      ],
    },
  ]

  const getCategory = (id: string) => {
    return skillCategories.find((category) => category.id === id) || skillCategories[0]
  }

  const currentCategory = getCategory(activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="max-w-5xl mx-auto" ref={ref}>
      <Tabs defaultValue="programming" value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
        <TabsList className="grid grid-cols-3 w-full max-w-2xl mx-auto">
          {skillCategories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="bg-white p-8 rounded-xl border border-beige-200 shadow-lg"
      >
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">{currentCategory.name}</h3>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {currentCategory.skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div className="relative w-16 h-16 mb-3 transition-transform duration-300 hover:rotate-12">
                <Image
                  src={skill.icon || "/placeholder.svg"}
                  alt={skill.name}
                  width={64}
                  height={64}
                  className="object-contain drop-shadow-md"
                />
              </div>
              <h4 className="font-medium text-gray-800 text-center text-sm">{skill.name}</h4>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
