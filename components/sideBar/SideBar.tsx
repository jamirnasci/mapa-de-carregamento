'use client'
import { Accordion } from "@heroui/react"
import { FaTruckLoading } from "react-icons/fa"
import { FaUserDoctor } from "react-icons/fa6"
import { IoCalendarOutline, IoPersonOutline } from "react-icons/io5"
import { MdOutlineMedicalServices, MdOutlinePayments } from "react-icons/md"
import { TbReport } from "react-icons/tb"

export default function SideBar() {

    const SIDEBAR_BTN_CLASS = "w-full text-left p-3 text-white font-medium flex items-center cursor-pointer"
    return (
        <div className="h-[100vh] w-[250px] shadow-2xl flex flex-col justify-between bg-blue-800">
            <div className="flex items-start flex-col text-white">

                <h3 className="text-xl font-bold text-white mt-4 mb-4 ml-4">
                    Multi Clin
                </h3>
                <a href="/mapa-de-carregamento" className={SIDEBAR_BTN_CLASS}>
                    <FaTruckLoading size={18}/>
                    <span className="ml-2 text-sm">Mapa de Carregamento</span>
                </a>
                <Accordion className="w-full max-w-md">
                    <Accordion.Item>
                        <Accordion.Heading>
                            <Accordion.Trigger>
                                <span className="flex items-center">
                                    <TbReport size={20}/>
                                    <span className="ml-2">Consultas</span>
                                </span>
                            </Accordion.Trigger>
                        </Accordion.Heading>
                        <Accordion.Panel className="bg-blue-950 flex items-center">
                            <Accordion.Body className="p-0 m-0">
                                <a className={SIDEBAR_BTN_CLASS} href="/mapa-de-carregamento">
                                    Mapa de Carregamento
                                </a>
                                <a className={SIDEBAR_BTN_CLASS} href="/mapa-de-carregamento">
                                    Romaneio
                                </a>
                            </Accordion.Body>
                        </Accordion.Panel>
                    </Accordion.Item>
                </Accordion>
            </div>
            <div className="flex justify-end w-full p-2">
                <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg" onClick={() => {

                }}>Sair</button>
            </div>
        </div>
    )
}