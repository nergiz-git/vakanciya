
import "./vacancies.css";
import {
    Search, 
    MapPin, 
    Bookmark,
    ChevronDown,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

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