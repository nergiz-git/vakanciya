
import "./vacancies.css";
import {
    Search, 
    MapPin, 
    Bookmark,
    ChevronDown,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

const vacancies = [
    {
        letter: "G",
        title: "Satış məsləhətçisi",
        company: "Grandmart",
        location: "Bakı, Nəsimi",
        type: "Tam ştat",
        salary: "900 – 1 200 ₼",
        time: "2 saat əvvəl",
        urgent: true
    },
    {
        letter: "B",
        title: "Kassir",
        company: "Bravo",
        location: "Bakı, Yasamal",
        type: "Növbəli",
        salary: "800 – 950 ₼",
        time: "5 saat əvvəl"
    },
    {
        letter: "K",
        title: "Mağaza meneceri",
        company: "Kapital Bank Market",
        location: "Bakı, Xətai",
        type: "Tam ştat",
        salary: "1 300 – 1 700 ₼",
        time: "Dünən"
    },
    {
        letter: "A",
        title: "Satış nümayəndəsi",
        company: "Azərsun",
        location: "Bakı, Binəqədi",
        type: "Tam ştat",
        salary: "1 000 – 1 400 ₼",
        time: "Dünən",
        urgent: true
    },
    {
        letter: "O",
        title: "Satıcı-konsultant",
        company: "Oba Market",
        location: "Bakı, Sabunçu",
        type: "Yarım ştat",
        salary: "750 – 900 ₼",
        time: "2 gün əvvəl"
    },
    {
        letter: "E",
        title: "Mağaza administratoru",
        company: "Euroopt",
        location: "Bakı, Nərimanov",
        type: "Tam ştat",
        salary: "950 – 1 150 ₼",
        time: "3 gün əvvəl"
    }
];
export default function Vacancies() {
    return (
        <div className="vacancies-page">
            <section className="vacancy-search">
                <div className="container">
                    <h1>12 480 aktiv vakansiya</h1>
                    <div className="search-bar">
                        <div className="search-input">
                            <Search size={20} color="#E8174F" className="search" />
                            <input type="text" placeholder="Vəzifə, açar söz və ya şirkət" />
                        </div>
                        <div className="search-location">
                            <MapPin size={19} color="#E8174F" />
                            <span>Bakı, bütün rayonlar</span>
                        </div>
                        <button className="search-button">Axtar</button>
                    </div>
                </div>
            </section>






            <section className="vacancies-content">
                <aside className="vacancy-filters"></aside>
                <div className="vacancy-results"></div>
            </section>
        </div>
    );
}