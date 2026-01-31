import { useState } from 'react';
import { LockKeyhole, TvMinimalPlay } from 'lucide-react';

const Info = () => {
    const [show, setShow] = useState(false);

    return (
        <div className="mt-6 flex items-center w-full justify-between">
            <div className="flex flex-col gap-2 text-[#00A2F7]">
                <p className="font-bold">Pratique com projetos reais</p>
                <p className=" w-auto max-w-175 text-sm">Em vez de apenas ensinar teoria, focamos em código real para inspirar seu próximo projeto. Aprender não precisa ser chato.</p>
                <div className='flex items-center gap-4'>
                    <button className="w-44 h-8 bg-[#00A2F7] text-white rounded-md cursor-pointer flex justify-center items-center gap-2 hover:opacity-70" onClick={() => setShow(!show)}>
                        <LockKeyhole size={16}/>
                        {show ? <p>Bloquear aula</p> : <p>Desbloquear aula</p>}
                    </button>

                    {show && (
                        <p className='flex items-center gap-2 cursor-pointer hover:underline'>
                        <TvMinimalPlay />
                        Clique aqui para assistir a sua aula!
                    </p>
                    )}
                </div>
            </div>
            <div className="flex flex-col  gap-1 text-[#00A2F7] bg-white rounded-md p-2">
                <p className="font-bold text-md">Curso Rápido</p>
                <p className="text-md">Cursos práticos de curta duração</p>
                <button className="w-36 border py-1 rounded-md cursor-pointer hover:bg-[#00A2F7] hover:text-white">Assistir</button>
            </div>
        </div>
    );
}

export default Info;