'use client'
import { IMapaLine } from "@/types/MapaLine";
import { useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";

interface MapaLineProps {
    line: IMapaLine
    onChange: (id: string, newLine: IMapaLine) => void
    removeLine: (id: string) => void
}

export function MapaLine(props: MapaLineProps) {

    const [lotes, setLotes] = useState<string[]>([
        '2134211', '2134212', '2134213', '2134214', '2134215'
    ]);

    const TD_CLASS = 'border border-gray-600 px-2 text-sm whitespace-nowrap';
    const INPUT_CLASS = 'px-1 py-1 ml-1 h-5 outline-none border-none';

    return (
        <tr className="odd:bg-white even:bg-gray-200">
            <td>                
                <IoCloseCircle size={22} className="text-red-600" onClick={() => props.removeLine(props.line.id)}/>
            </td>
            {/*codigo do iem*/}
            <td className={TD_CLASS}>
                <input 
                    className={INPUT_CLASS} 
                    type="text" 
                    name="ItemCode" 
                    id="ItemCode" 
                    onInput={(e: any)=>{
                        const newLine = {...props.line, U_CodItem: e.target.value};
                        props.onChange(props.line.id, newLine);
                    }}
                    onBlur={()=>{
                        alert(props.line.U_CodItem)
                    }}
                />
            </td>
            {/*lote */}
            <td className={TD_CLASS}>
                <input type="text" list="lotes" className={INPUT_CLASS} />
                <datalist id="lotes">
                    {
                        lotes.map((lote, index) => {
                            return (
                                <option key={index} value={lote}>{lote}</option>
                            )
                        })
                    }
                </datalist>
                {/*
                <select name="Lote" id="Lote" className={INPUT_CLASS}>
                    <option value=""></option>
                </select>*/}
            </td>
            {/*invoice*/}
            <td className={TD_CLASS}>{props.line.U_Invoice}</td>
            {/*codigo do cliente*/}
            <td className={TD_CLASS}>{props.line.U_CodClient}</td>
            {/*nome do cliente*/}
            <td className={TD_CLASS}>{props.line.U_CardName}</td>
            {/*descricao item*/}
            <td className={TD_CLASS}>{props.line.U_DescItem}</td>
            {/*unidade*/}
            <td className={TD_CLASS}>{props.line.U_Unidade}</td>
            {/*quantidade*/}
            <td className={TD_CLASS}>{props.line.U_Quant}</td>
            {/*preco*/}
            <td className={TD_CLASS}>{props.line.U_Preco}</td>
            {/*total*/}
            <td className={TD_CLASS}>{props.line.U_Total}</td>
            {/*fabricacao*/}
            <td className={TD_CLASS}>{props.line.U_Fabric}</td>
            {/*validade*/}
            <td className={TD_CLASS}>{props.line.U_Validade}</td>
            {/*cidade*/}
            <td className={TD_CLASS}>{props.line.U_Cidade}</td>
            {/*pais*/}
            <td className={TD_CLASS}>{props.line.U_Pais}</td>
            {/*bairro*/}
            <td className={TD_CLASS}>{props.line.U_Bairro}</td>
            {/*cep*/}
            <td className={TD_CLASS}>{props.line.U_Cep}</td>
            {/*rua*/}
            <td className={TD_CLASS}>{props.line.U_Rua}</td>
            {/*deposito*/}
            <td className={TD_CLASS}>{props.line.U_Deposito}</td>
            {/*peso pallet*/}
            <td className={TD_CLASS}>{props.line.U_PPalet}</td>
            {/*peso referencia*/}
            <td className={TD_CLASS}>{props.line.U_PRef}</td>
            {/*peso liquido*/}
            <td className={TD_CLASS}>{props.line.U_PLiq}</td>
            {/*peso bruto*/}
            <td className={TD_CLASS}>{props.line.U_PBru}</td>
            {/*nº pallet*/}
            <td className={TD_CLASS}>{props.line.U_NPalet}</td>
        </tr>
    )
}