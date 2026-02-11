"use client";

import { useEffect, useState } from "react";
import {
  Book,
  Bookmark,
  ChevronLeft,
  Feather,
  Quote,
  Trash2,
  X,
} from "lucide-react";

type JournalEntry = {
  id: string;
  date: string;
  title: string;
  content?: string;
  mistakes: string;
  successes: string;
  important: string;
  observations: string;
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "text";
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: ButtonProps) => {
  const baseStyle =
    "px-6 py-2 rounded-full font-serif text-sm transition-all duration-300 flex items-center justify-center gap-2 tracking-wide";

  const variants = {
    primary:
      "bg-stone-800 text-stone-50 hover:bg-stone-700 shadow-md hover:shadow-lg hover:-translate-y-0.5",
    secondary: "bg-stone-200 text-stone-700 hover:bg-stone-300",
    ghost: "bg-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100",
    text: "p-0 hover:text-red-800 underline decoration-1 underline-offset-4 decoration-stone-300",
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

const RuledInput = ({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) => {
  return (
    <div className="mb-8 group">
      <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2 font-sans">
        {label}
      </label>
      {multiline ? (
        <div className="relative">
          <textarea
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent border-0 border-b-2 border-stone-200 text-stone-800 text-lg font-serif leading-8 p-0 focus:ring-0 focus:border-stone-800 placeholder:text-stone-300 transition-colors resize-none min-h-[120px]"
            style={{
              backgroundImage:
                "linear-gradient(transparent 31px, #E7E5E4 32px)",
              backgroundSize: "100% 32px",
              lineHeight: "32px",
            }}
          />
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent border-0 border-b-2 border-stone-200 text-stone-800 text-xl font-serif p-2 focus:ring-0 focus:border-stone-800 placeholder:text-stone-300 transition-colors"
        />
      )}
    </div>
  );
};

export default function Home() {
  const [view, setView] = useState<"cover" | "index" | "write" | "read">(
    "cover"
  );
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("kaizen_journal_v2");
    if (saved) {
      setEntries(JSON.parse(saved) as JournalEntry[]);
    } else {
      const welcome: JournalEntry = {
        id: "welcome",
        date: new Date().toISOString(),
        title: "O Inicio da Jornada",
        content:
          "Este e o seu novo diario de evolucao. O design foi simplificado para focar no que importa: suas palavras e seu progresso.",
        mistakes: "Nao ter comecado antes.",
        successes: "Dar o primeiro passo hoje.",
        important: "A consistencia vence a intensidade.",
        observations: "Escreva todos os dias.",
      };
      setEntries([welcome]);
    }
  }, []);

  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem("kaizen_journal_v2", JSON.stringify(entries));
    }
  }, [entries]);

  const handleDelete = (id: string) => {
    if (window.confirm("Arrancar esta pagina do diario?")) {
      const newEntries = entries.filter((entry) => entry.id !== id);
      setEntries(newEntries);
      setView("index");
      setSelectedEntry(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#EBE9E4] text-stone-800 font-serif flex items-center justify-center p-4 md:p-8">
      <div
        className="fixed inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(#D6D3CD 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div className="relative z-10 w-full max-w-4xl bg-[#FDFBF7] shadow-2xl rounded-r-lg rounded-l-[4px] min-h-[85vh] flex flex-col md:flex-row overflow-hidden border border-stone-200">
        <div className="hidden md:block w-12 bg-stone-800 border-r border-stone-900 relative shadow-inner">
          <div className="absolute top-0 bottom-0 left-2 w-[1px] bg-stone-700/50"></div>
          <div className="absolute top-10 left-0 w-full h-[2px] bg-stone-600/30"></div>
          <div className="absolute bottom-10 left-0 w-full h-[2px] bg-stone-600/30"></div>
        </div>

        <div className="md:hidden h-3 bg-stone-800 w-full"></div>

        <div className="flex-1 flex flex-col relative">
          {view !== "cover" && (
            <header className="px-8 py-6 flex items-center justify-between border-b border-stone-100">
              <div
                className="flex items-center gap-2 cursor-pointer text-stone-500 hover:text-stone-800 transition-colors"
                onClick={() => setView("index")}
              >
                <Book size={18} />
                <span className="text-sm font-sans font-bold tracking-widest uppercase">
                  Indice
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-sans text-stone-400 uppercase tracking-widest">
                  {new Date().toLocaleDateString("pt-BR", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </span>
                <button
                  onClick={() => setView("write")}
                  className="bg-red-800 text-white p-2 rounded-full hover:bg-red-900 shadow-md transition-transform hover:scale-110 active:scale-95"
                  title="Nova Pagina"
                >
                  <Feather size={18} />
                </button>
              </div>
            </header>
          )}

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {view === "cover" && (
              <CoverView
                entryCount={entries.length}
                onOpen={() => setView("index")}
              />
            )}

            {view === "index" && (
              <IndexView
                entries={entries}
                onSelect={(entry) => {
                  setSelectedEntry(entry);
                  setView("read");
                }}
                onNew={() => setView("write")}
              />
            )}

            {view === "write" && (
              <WriteView
                onCancel={() => setView("index")}
                onSave={(entry) => {
                  setEntries([entry, ...entries]);
                  setView("index");
                }}
              />
            )}

            {view === "read" && selectedEntry && (
              <ReadView
                entry={selectedEntry}
                onBack={() => setView("index")}
                onDelete={() => handleDelete(selectedEntry.id)}
              />
            )}
          </div>

          {view !== "cover" && (
            <div className="p-4 text-center border-t border-stone-100 mt-auto">
              <span className="text-[10px] font-sans text-stone-300 tracking-[0.3em] uppercase">
                Kaizen Journal - Vol. 1
              </span>
            </div>
          )}
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-stone-200/20 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
}

function CoverView({
  entryCount,
  onOpen,
}: {
  entryCount: number;
  onOpen: () => void;
}) {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-[#FDFBF7]">
      <div className="mb-8 p-6 border-4 border-double border-stone-800 rounded-lg">
        <Feather size={48} className="text-stone-800 mx-auto mb-4" />
        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-stone-900 mb-2 font-serif">
          Kaizen
        </h1>
        <p className="text-xl italic text-stone-500 font-serif">
          Diario de Evolucao
        </p>
      </div>

      <p className="max-w-md text-stone-600 mb-12 leading-relaxed font-serif">
        "O que nao e registrado nao pode ser melhorado. Este livro contem {entryCount}
        dias de aprendizado."
      </p>

      <Button onClick={onOpen} className="!px-10 !py-3 !text-lg">
        Abrir Diario
      </Button>
    </div>
  );
}

function IndexView({
  entries,
  onSelect,
  onNew,
}: {
  entries: JournalEntry[];
  onSelect: (entry: JournalEntry) => void;
  onNew: () => void;
}) {
  return (
    <div className="p-8 md:p-12 animate-in fade-in duration-500">
      <div className="flex items-end justify-between mb-12 border-b-2 border-stone-800 pb-4">
        <h2 className="text-4xl font-bold text-stone-900">Sumario</h2>
        <span className="font-serif italic text-stone-500">Seus registros</span>
      </div>

      <div className="space-y-6">
        {entries.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <p className="italic mb-4">As paginas estao em branco...</p>
            <Button variant="ghost" onClick={onNew}>
              Escrever primeira pagina
            </Button>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              onClick={() => onSelect(entry)}
              className="group flex items-baseline justify-between py-3 border-b border-stone-200 border-dashed hover:border-solid hover:border-stone-400 cursor-pointer transition-all"
            >
              <div className="flex-1 pr-4">
                <h3 className="text-xl font-medium text-stone-800 group-hover:text-red-800 transition-colors line-clamp-1">
                  {entry.title || "Sem titulo"}
                </h3>
                <p className="text-sm text-stone-500 font-sans mt-1 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {entry.mistakes?.substring(0, 50)}...
                </p>
              </div>
              <div className="whitespace-nowrap font-sans text-xs font-bold text-stone-400 uppercase tracking-widest">
                {new Date(entry.date).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "short",
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-16 text-center">
        <button
          onClick={onNew}
          className="group inline-flex items-center gap-2 text-stone-400 hover:text-red-800 transition-colors"
        >
          <Feather size={16} className="group-hover:-translate-y-1 transition-transform" />
          <span className="font-sans text-xs font-bold tracking-widest uppercase border-b border-transparent group-hover:border-red-800">
            Escrever nova entrada
          </span>
        </button>
      </div>
    </div>
  );
}

function WriteView({
  onCancel,
  onSave,
}: {
  onCancel: () => void;
  onSave: (entry: JournalEntry) => void;
}) {
  const [formData, setFormData] = useState({
    title: "",
    mistakes: "",
    successes: "",
    important: "",
    observations: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.mistakes && !formData.successes) {
      window.alert(
        "Um diario precisa de conteudo. Preencha pelo menos os erros ou acertos."
      );
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...formData,
    });
  };

  return (
    <div className="p-8 md:p-12 max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
          <span className="text-stone-300 text-4xl">¶</span>
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </h2>
        <Button variant="ghost" onClick={onCancel} className="!p-2">
          <X size={20} />
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <RuledInput
          label="Titulo do Dia"
          placeholder="De um titulo para o dia de hoje..."
          value={formData.title}
          onChange={(value) => setFormData({ ...formData, title: value })}
        />

        <div className="grid md:grid-cols-2 gap-8">
          <RuledInput
            label="Erros (O que aprender?)"
            multiline
            placeholder="Errar e humano. Reconhecer e divino..."
            value={formData.mistakes}
            onChange={(value) => setFormData({ ...formData, mistakes: value })}
          />
          <RuledInput
            label="Acertos (O que manter?)"
            multiline
            placeholder="Pequenas vitorias constroem grandes imperios..."
            value={formData.successes}
            onChange={(value) =>
              setFormData({ ...formData, successes: value })
            }
          />
        </div>

        <RuledInput
          label="Pontos Importantes"
          multiline
          placeholder="Ideias, insights, momentos..."
          value={formData.important}
          onChange={(value) => setFormData({ ...formData, important: value })}
        />

        <RuledInput
          label="Observacoes Finais"
          placeholder="Como voce se sente?"
          value={formData.observations}
          onChange={(value) =>
            setFormData({ ...formData, observations: value })
          }
        />

        <div className="flex justify-end gap-4 mt-12 pt-8 border-t border-stone-100">
          <Button variant="ghost" onClick={onCancel}>
            Descartar Rascunho
          </Button>
          <Button type="submit">Assinar e Guardar</Button>
        </div>
      </form>
    </div>
  );
}

function ReadView({
  entry,
  onBack,
  onDelete,
}: {
  entry: JournalEntry;
  onBack: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="p-8 md:p-12 max-w-3xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-start mb-12">
        <div>
          <span className="block font-sans text-xs font-bold text-red-800 uppercase tracking-widest mb-2">
            {new Date(entry.date).toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
            })}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight">
            {entry.title || "Registro Sem Titulo"}
          </h1>
          <div className="mt-2 text-stone-400 font-sans text-sm">
            {new Date(entry.date).toLocaleDateString("pt-BR", {
              day: "numeric",
              month: "long",
            })}
          </div>
        </div>

        <div className="flex gap-2 print:hidden">
          <Button variant="ghost" onClick={onBack} className="!p-2" title="Voltar">
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="ghost"
            onClick={onDelete}
            className="!p-2 text-red-400 hover:text-red-700"
            title="Arrancar pagina"
          >
            <Trash2 size={18} />
          </Button>
        </div>
      </div>

      <div className="max-w-none">
        <div className="mb-10">
          <SectionTitle icon={Quote}>Reflexao sobre Erros</SectionTitle>
          <p className="text-stone-700 leading-relaxed border-l-4 border-red-800/20 pl-4 italic">
            {entry.mistakes}
          </p>
        </div>

        <div className="mb-10">
          <SectionTitle icon={Bookmark}>Vitorias do Dia</SectionTitle>
          <p className="text-stone-700 leading-relaxed">{entry.successes}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="bg-stone-100 p-6 rounded-lg rotate-1">
            <h4 className="font-bold text-stone-900 mb-2 font-sans text-xs uppercase tracking-widest">
              Pontos Importantes
            </h4>
            <p className="text-sm text-stone-600">{entry.important}</p>
          </div>
          <div className="bg-stone-100 p-6 rounded-lg -rotate-1">
            <h4 className="font-bold text-stone-900 mb-2 font-sans text-xs uppercase tracking-widest">
              Observacoes
            </h4>
            <p className="text-sm text-stone-600">{entry.observations}</p>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-stone-200 flex justify-center">
        <div className="text-center">
          <div className="text-4xl text-stone-300 mb-2">❦</div>
          <p className="text-xs font-sans text-stone-400 uppercase tracking-widest">
            Fim do registro
          </p>
        </div>
      </div>
    </div>
  );
}

const SectionTitle = ({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) => (
  <h3 className="flex items-center gap-3 text-lg font-bold text-stone-900 mb-4 font-sans uppercase tracking-wider">
    <Icon size={16} className="text-stone-400" />
    {children}
  </h3>
);
