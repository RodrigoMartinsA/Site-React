import { Search } from "lucide-react";

type FilterProps = {
    title?: string;         // Título opcional
    placeholder?: string    // Placeholder opcional
}

function Filter({title, placeholder}: FilterProps) { // Função recebe props opcionais
    return (
        <div className="flex flex-col items-center">
            <p className=" font-bold text-[#00A2F7] text-xl mt-10">{title}</p> {/* Exibe o título se fornecido */}
            <p className="text-xs text-[#00A2F7]">Conteúdo exclusivo todos os dias</p>

            <div className="flex gap-2 items-center mt-2">
                <input 
                type="text"
                placeholder={placeholder}
                className="bg-white border-[#F2F2F2] rounded-md w-[80vw] max-w-153.75 h-8.75 text-sm px-2"/>

                <div className="h-8.75 w-8.75 flex  justify-center items-center rounded-md bg-[#E6F4FF] cursor-pointer">
                    <Search size={16} className="text-[#00A2F7] "/>
                </div>
            </div>
        </div>
    );
}

export default Filter;