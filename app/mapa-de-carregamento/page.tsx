'use client'
import SideBar from "@/components/sideBar/SideBar";
import { MapaLine } from "@/components/tables/MapaLine";
import { IMapaLine } from "@/types/MapaLine";
import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";

export default function MapaDeCarregamento() {

    const [lines, setLines] = useState<IMapaLine[]>([{
        id: crypto.randomUUID(),
        Code: '',
        U_NPedido: '',
        U_Data: '',
        U_CodItem: "",
        U_Lote: "",
        U_Invoice: "",
        U_CodClient: "",
        U_CardName: "",
        U_DescItem: "",
        U_Unidade: "",
        U_Quant: 0,
        U_Preco: 0,
        U_Total: 0,
        U_Fabric: "",
        U_Validade: "",
        U_Cidade: "",
        U_Pais: "",
        U_Bairro: "",
        U_Cep: "",
        U_Rua: "",
        U_Deposito: "",
        U_PPalet: 0,
        U_PRef: 0,
        U_PLiq: 0,
        U_PBru: 0,
        U_NPalet: 0
    }]);
    const updateLine = (id: string, newLine: IMapaLine) => {
        const newLines = [...lines];
        const index = newLines.findIndex(line => line.id === id);
        if (index !== -1) {
            newLines[index] = newLine;
            setLines(newLines);
        }
    }
    const addLine = () => {
        console.log(lines)
        let id = crypto.randomUUID();
        setLines([...lines, {
            id: id,
            Code: '',
            U_NPedido: '',
            U_Data: '',
            U_CodItem: "",
            U_Lote: "",
            U_Invoice: "",
            U_CodClient: "",
            U_CardName: "",
            U_DescItem: "",
            U_Unidade: "",
            U_Quant: 0,
            U_Preco: 0,
            U_Total: 0,
            U_Fabric: "",
            U_Validade: "",
            U_Cidade: "",
            U_Pais: "",
            U_Bairro: "",
            U_Cep: "",
            U_Rua: "",
            U_Deposito: "",
            U_PPalet: 0,
            U_PRef: 0,
            U_PLiq: 0,
            U_PBru: 0,
            U_NPalet: 0
        }]);
    };
    const removeLine = (id: string) => {
        setLines(prev => prev.filter(line => line.id !== id));
    };
    const INPUT_CLASS = 'border border-gray-400 rounded-xs px-2 py-1 ml-1 h-5 outline-none text-sm';
    const INPUT_BOX_CLASS = 'flex justify-between items-center mb-1';
    const LABEL_CLASS = 'text-sm text-gray-700';
    const TABLE_CLASS = 'border border-gray-600 rounded-xs';
    const TH_CLASS = 'border border-gray-600 px-2 text-sm font-normal whitespace-nowrap';
    return (
        <div className="w-[100%] flex">
            <SideBar />
            {/** subtrair da largura da sidebar */}
            <section className="p-1 max-w-[calc(100vw-250px)] max-h-[100vh] overflow-y-auto">
                {/* cabecalho do mapa*/}
                <div className="flex justify-between">
                    <div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Code</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Número do pedido</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Lacre</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Datalog</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Cubagem</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Data</label>
                            <input type="date" name="" id="" className={INPUT_CLASS} />
                        </div>

                    </div>
                    <div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Veículo</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Placa</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Motorista</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Transportadora</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                        <div className={INPUT_BOX_CLASS}>
                            <label htmlFor="" className={LABEL_CLASS}>Observação</label>
                            <input type="text" name="" id="" className={INPUT_CLASS} />
                        </div>
                    </div>
                </div>
                {/* tabela */}
                <div className="mt-10 overflow-x-auto px-2 py-1">
                    <FaPlusCircle onClick={() => addLine()} className="text-blue-500 mb-1" size={20}/>
                    <table className={TABLE_CLASS}>
                        <thead>
                            <tr>
                                <th></th>
                                <th className={TH_CLASS}>Código do item</th>
                                <th className={TH_CLASS}>Lote</th>
                                <th className={TH_CLASS}>Invoice</th>
                                <th className={TH_CLASS}>Código do cliente</th>
                                <th className={TH_CLASS}>Nome do cliente</th>
                                <th className={TH_CLASS}>Descrição do item</th>
                                <th className={TH_CLASS}>Unidade</th>
                                <th className={TH_CLASS}>Quantidade</th>
                                <th className={TH_CLASS}>Preço</th>
                                <th className={TH_CLASS}>Total</th>
                                <th className={TH_CLASS}>Fabricação</th>
                                <th className={TH_CLASS}>Validade</th>
                                <th className={TH_CLASS}>Cidade</th>
                                <th className={TH_CLASS}>País</th>
                                <th className={TH_CLASS}>Bairro</th>
                                <th className={TH_CLASS}>Cep</th>
                                <th className={TH_CLASS}>Rua</th>
                                <th className={TH_CLASS}>Depósito</th>
                                <th className={TH_CLASS}>Peso do palet</th>
                                <th className={TH_CLASS}>Peso Referência</th>
                                <th className={TH_CLASS}>Peso Líquido</th>
                                <th className={TH_CLASS}>Peso Bruto</th>
                                <th className={TH_CLASS}>Nº Pallet</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                lines.map((line, index) => {
                                    return (
                                        <MapaLine line={line} key={line.id} onChange={updateLine} removeLine={removeLine} />
                                    );
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}