import Header from './components/Header';
import PatientList from './components/PatientList';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        <PatientList />
      </main>
    </div>
  );
}
