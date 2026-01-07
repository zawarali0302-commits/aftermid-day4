import { useLocaleStore } from "../stores/useLocaleStore";

const DummyLocaleComponent = () => {
      const {locale, setLocale} = useLocaleStore();

  return (
    <div>
        <div>
        <h1>Language: {locale}</h1>
        <button onClick={() => setLocale("en")} className="px-4 py-2 bg-blue-500 mr-2">English</button>
        <button onClick={() => setLocale("es")} className="px-4 py-2 bg-blue-500 mr-2">Spanish</button>
        <button onClick={() => setLocale("fr")} className="px-4 py-2 bg-blue-500 mr-2">French</button>
      </div>

      <div>
        <select value={locale}  onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>
      </div>
    </div>
  )
}

export default DummyLocaleComponent
