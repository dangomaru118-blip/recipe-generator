import { X, ExternalLink, Youtube, RefreshCw, Clock, Flame, Zap, ChefHat, Plus, AlertCircle, Crown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { recipes, type Recipe } from '@/data/recipes';
import { filterRecipes, pickRecipes, cookpadUrl, youtubeUrl, type Filters } from '@/lib/recipeLogic';

const COMMON_INGREDIENTS = [
  '豚肉', '鶏肉', '牛肉', 'ひき肉', '卵', '豆腐', '納豆', 'ツナ缶',
  'キャベツ', 'もやし', '玉ねぎ', 'にんじん', 'じゃがいも', 'ねぎ', 'ピーマン', 'キムチ',
  '冷凍うどん', 'パスタ', 'ご飯', 'パン', 'チーズ', 'ベーコン', 'かぼちゃ', '大根',
];

const FILTER_OPTIONS: { key: keyof Filters; label: string }[] = [
  { key: 'within10', label: '10分以内' },
  { key: 'microwaveOnly', label: 'レンジだけ' },
  { key: 'onePanOnly', label: 'フライパン1つ' },
];

const tagIcon = (tag: string) => {
  if (tag === '10分以内') return <Zap className="h-3.5 w-3.5" />;
  if (tag === 'レンジ可') return <Flame className="h-3.5 w-3.5" />;
  return <ChefHat className="h-3.5 w-3.5" />;
};

function SuggestionCard({ recipe, rank }: { recipe: Recipe; rank?: number }) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-orange-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      {rank !== undefined && (
        <span className="absolute -top-3 left-5 rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-white shadow">
          No.{rank}
        </span>
      )}
      {recipe.popularity === 5 && (
        <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 shadow-sm">
          <Crown className="h-3 w-3" />定番人気
        </span>
      )}
      <h3 className="mt-1 pr-16 text-xl font-bold leading-snug text-neutral-800">{recipe.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500">{recipe.comment}</p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">
          <Clock className="h-3.5 w-3.5" />{recipe.time}
        </span>
        {recipe.tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">
            {tagIcon(tag)}{tag}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <a
          href={cookpadUrl(recipe.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
        >
          <ExternalLink className="h-4 w-4" />
          クックパッドで作り方を見る
        </a>
        <a
          href={youtubeUrl(recipe.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-500 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-red-600 active:scale-95"
        >
          <Youtube className="h-4 w-4" />
          YouTubeで動画を見る
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [filters, setFilters] = useState<Filters>({ within10: false, microwaveOnly: false, onePanOnly: false });
  const [count, setCount] = useState<1 | 3>(1);
  const [suggestions, setSuggestions] = useState<Recipe[] | null>(null);
  const [shown, setShown] = useState<Set<string>>(new Set());
  const [notFound, setNotFound] = useState(false);

  const toggleIngredient = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((v) => v !== name) : [...prev, name]));
    setSuggestions(null);
  };

  const addCustom = () => {
    const name = customInput.trim().replace(/\s+/g, '');
    if (!name) return;
    if (!selected.includes(name)) setSelected((prev) => [...prev, name]);
    setCustomInput('');
    setSuggestions(null);
  };

  const toggleFilter = (key: keyof Filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    setSuggestions(null);
  };

  const candidatePool = useMemo(
    () => filterRecipes(recipes, selected, filters),
    [selected, filters],
  );

  const roll = () => {
    const picked = pickRecipes(candidatePool, count, shown, selected);
    setSuggestions(picked);
    setShown((prev) => new Set([...prev, ...picked.map((r) => r.name)]));
    setNotFound(candidatePool.length === 0);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-neutral-800">
      <div className="mx-auto max-w-lg px-4 pb-40 pt-8">
        {/* Header */}
        <header className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 shadow-lg shadow-orange-200">
            <ChefHat className="h-8 w-8 text-white" />
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight">今夜の晩御飯ガチャ</h1>
          <p className="mt-1 text-sm text-neutral-500">冷蔵庫の中身を選ぶだけ。今夜のメニューをすぐ提案。</p>
        </header>

        {/* Ingredient chips */}
        <section className="mt-7">
          <h2 className="text-sm font-bold text-neutral-700">冷蔵庫にある食材をタップ</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {COMMON_INGREDIENTS.map((name) => {
              const active = selected.includes(name);
              return (
                <button
                  key={name}
                  onClick={() => toggleIngredient(name)}
                  className={`rounded-full border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${
                    active
                      ? 'border-orange-500 bg-orange-500 text-white shadow-sm shadow-orange-200'
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-orange-300 hover:text-orange-600'
                  }`}
                >
                  {name}
                </button>
              );
            })}
            {selected.filter((s) => !COMMON_INGREDIENTS.includes(s)).map((name) => (
              <button
                key={name}
                onClick={() => toggleIngredient(name)}
                className="inline-flex items-center gap-1 rounded-full border border-orange-500 bg-orange-500 px-3.5 py-2 text-sm font-medium text-white shadow-sm shadow-orange-200 transition active:scale-95"
              >
                {name}
                <X className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          {/* Free input */}
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              addCustom();
            }}
          >
            <input
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="その他の食材を入力（例：しめじ）"
              className="min-w-0 flex-1 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-neutral-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-neutral-700 active:scale-95"
            >
              <Plus className="h-4 w-4" />追加
            </button>
          </form>
        </section>

        {/* Filters */}
        <section className="mt-7">
          <h2 className="text-sm font-bold text-neutral-700">こだわり条件（任意）</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {FILTER_OPTIONS.map(({ key, label }) => {
              const active = filters[key];
              return (
                <button
                  key={key}
                  onClick={() => toggleFilter(key)}
                  className={`rounded-full border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${
                    active
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-neutral-200 bg-white text-neutral-500 hover:border-orange-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            <div className="ml-auto flex overflow-hidden rounded-full border border-neutral-200 bg-white text-sm">
              {([1, 3] as const).map((n) => (
                <button
                  key={n}
                  onClick={() => { setCount(n); setSuggestions(null); }}
                  className={`px-3.5 py-2 font-medium transition ${count === n ? 'bg-orange-500 text-white' : 'text-neutral-500 hover:text-orange-600'}`}
                >
                  {n}品
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gacha button */}
        <button
          onClick={roll}
          className="mt-8 w-full rounded-2xl bg-gradient-to-b from-orange-400 to-orange-500 py-4 text-lg font-extrabold text-white shadow-lg shadow-orange-300/60 transition hover:from-orange-500 hover:to-orange-600 active:scale-[0.98]"
        >
          晩御飯を決める！
        </button>

        {/* Results */}
        {notFound && (
          <div className="mt-6 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>条件に合う料理が見つかりませんでした。食材を増やすか、条件を変えてみてください。</span>
          </div>
        )}

        {suggestions && suggestions.length > 0 && (
          <section className="mt-6">
            {count === 3 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {suggestions.map((r, i) => <SuggestionCard key={r.name} recipe={r} rank={i + 1} />)}
              </div>
            ) : (
              <SuggestionCard recipe={suggestions[0]} />
            )}
            <button
              onClick={roll}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-orange-400 bg-white py-3.5 text-base font-bold text-orange-600 transition hover:bg-orange-50 active:scale-[0.98]"
            >
              <RefreshCw className="h-5 w-5" />
              別の候補にする
            </button>
          </section>
        )}
      </div>

      {/* Ad placeholder */}
      <div className="fixed inset-x-0 bottom-0 border-t border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-center px-4">
          <span className="text-xs text-neutral-300 select-none">広告バナー枠</span>
        </div>
      </div>
    </div>
  );
}
