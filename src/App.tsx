import React, { useState } from "react";
import {
  LayoutGrid,
  Map as MapIcon,
  Droplets,
  Settings,
  Plus,
  Thermometer,
  Bell,
  CheckCircle2,
  Clock,
  Droplet,
} from "lucide-react";

// Вспомогательный компонент иконок
const Icon = ({ name, size = 22, color = "currentColor" }) => {
  const icons = {
    dashboard: LayoutGrid,
    farm: MapIcon,
    droplets: Droplets,
    settings: Settings,
    temp: Thermometer,
    plus: Plus,
    check: CheckCircle2,
    clock: Clock,
    drop: Droplet,
  };
  const LucideIcon = icons[name] || LayoutGrid;
  return <LucideIcon size={size} color={color} />;
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const theme = {
    bg: "#F8FAFC",
    card: "#FFFFFF",
    primary: "#22C55E",
    accent: "#3B82F6",
    warning: "#F59E0B",
    danger: "#EF4444",
    textMain: "#0F172A",
    textSub: "#64748B",
    border: "#E2E8F0",
  };

  // --- СТРАНИЦА: ГЛАВНАЯ ---
  const Dashboard = () => (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: "800", margin: 0 }}>Главная</h1>
        <p style={{ color: theme.textSub, fontSize: 14 }}>
          Обзор системы на сегодня
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div style={cardStyle(theme)}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: theme.textSub,
              fontSize: 11,
              fontWeight: "bold",
              marginBottom: 8,
            }}
          >
            <Icon name="temp" size={14} color="#F59E0B" /> ВОЗДУХ
          </div>
          <div style={{ fontSize: 24, fontWeight: "bold" }}>+28°C</div>
          <div style={{ fontSize: 12, color: theme.primary }}>
            Ясно, без осадков
          </div>
        </div>
        <div style={cardStyle(theme)}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: theme.textSub,
              fontSize: 11,
              fontWeight: "bold",
              marginBottom: 8,
            }}
          >
            <Icon name="drop" size={14} color="#3B82F6" /> ПОЧВА
          </div>
          <div style={{ fontSize: 24, fontWeight: "bold" }}>18%</div>
          <div style={{ fontSize: 12, color: theme.danger }}>Нужен полив</div>
        </div>
      </div>

      <div style={cardStyle(theme)}>
        <h3 style={{ margin: "0 0 16px 0", fontSize: 16 }}>
          Эффективность воды
        </h3>
        <div
          style={{
            height: 8,
            background: "#E2E8F0",
            borderRadius: 4,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: "75%",
              height: "100%",
              background: theme.primary,
              borderRadius: 4,
            }}
          ></div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: theme.textSub,
          }}
        >
          <span>Использовано: 450м³</span>
          <span>Лимит: 600м³</span>
        </div>
      </div>
    </div>
  );

  // --- СТРАНИЦА: МОЯ ФЕРМА ---
  const FarmPage = () => (
    <div className="fade-in">
      <h1 style={{ fontSize: 24, fontWeight: "800", marginBottom: 20 }}>
        Мои участки
      </h1>
      {[
        {
          name: "Северное поле (A-1)",
          crop: "Кукуруза",
          status: "Норма",
          hum: "65%",
        },
        {
          name: "Центральный клин",
          crop: "Пшеница",
          status: "Сухо",
          hum: "32%",
        },
        { name: "Западный сад", crop: "Яблоки", status: "Полив", hum: "48%" },
      ].map((item, i) => (
        <div
          key={i}
          style={{
            ...cardStyle(theme),
            marginBottom: 12,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontWeight: "bold", fontSize: 16 }}>{item.name}</div>
            <div style={{ fontSize: 13, color: theme.textSub }}>
              {item.crop} • Влажность: {item.hum}
            </div>
          </div>
          <div
            style={{
              padding: "4px 10px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: "bold",
              backgroundColor: item.status === "Норма" ? "#DCFCE7" : "#FEE2E2",
              color: item.status === "Норма" ? "#166534" : "#991B1B",
            }}
          >
            {item.status}
          </div>
        </div>
      ))}
    </div>
  );

  // --- СТРАНИЦА: РАСПИСАНИЕ (ПОДРОБНОЕ) ---
  const SchedulePage = () => (
    <div className="fade-in">
      <h1 style={{ fontSize: 24, fontWeight: "800", marginBottom: 20 }}>
        График полива
      </h1>
      <div
        style={{
          borderLeft: `2px solid ${theme.border}`,
          marginLeft: 10,
          paddingLeft: 20,
        }}
      >
        {[
          {
            time: "06:00",
            task: "Авто-полив: Сектор А",
            type: "Завершено",
            done: true,
          },
          {
            time: "14:30",
            task: "Подача удобрений: Сектор Б",
            type: "Ожидание",
            done: false,
          },
          {
            time: "19:00",
            task: "Вечернее орошение: Сад",
            type: "Запланировано",
            done: false,
          },
        ].map((item, i) => (
          <div key={i} style={{ position: "relative", marginBottom: 24 }}>
            <div
              style={{
                position: "absolute",
                left: -31,
                top: 0,
                width: 20,
                height: 20,
                borderRadius: "50%",
                backgroundColor: item.done ? theme.primary : "#fff",
                border: `2px solid ${item.done ? theme.primary : theme.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {item.done && <Icon name="check" size={12} color="#fff" />}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: "bold",
                color: theme.primary,
                marginBottom: 4,
              }}
            >
              {item.time}
            </div>
            <div style={cardStyle(theme)}>
              <div style={{ fontWeight: "600" }}>{item.task}</div>
              <div
                style={{
                  fontSize: 12,
                  color: theme.textSub,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  marginTop: 4,
                }}
              >
                <Icon name="clock" size={12} /> {item.type}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- СТРАНИЦА: НАСТРОЙКИ ---
  const SettingsPage = () => (
    <div className="fade-in">
      <h1 style={{ fontSize: 24, fontWeight: "800", marginBottom: 20 }}>
        Меню
      </h1>
      <div
        style={{
          ...cardStyle(theme),
          display: "flex",
          alignItems: "center",
          gap: 15,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            background: theme.primary,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          А
        </div>
        <div>
          <div style={{ fontWeight: "bold" }}>Алишер Ибрагимов</div>
          <div style={{ fontSize: 12, color: theme.textSub }}>
            ID: 44290 • Фермер
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {["Настройки системы", "История поливов", "Техподдержка", "Выйти"].map(
          (btn) => (
            <button
              key={btn}
              style={{
                textAlign: "left",
                padding: "16px",
                borderRadius: 12,
                border: `1px solid ${theme.border}`,
                background: "#fff",
                fontWeight: "500",
              }}
            >
              {btn}
            </button>
          )
        )}
      </div>
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        backgroundColor: theme.bg,
        color: theme.textMain,
        fontFamily: "sans-serif",
      }}
    >
      <header
        style={{
          padding: "16px 20px",
          backgroundColor: "#fff",
          borderBottom: `1px solid ${theme.border}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{ background: theme.primary, padding: 6, borderRadius: 8 }}
          >
            <Icon name="droplets" size={16} color="#fff" />
          </div>
          <span style={{ fontWeight: "800", letterSpacing: -0.5 }}>
            AGRO<span style={{ color: theme.primary }}>TECH</span>
          </span>
        </div>
        <Bell size={20} color={theme.textSub} />
      </header>

      <main style={{ flex: 1, overflowY: "auto", padding: "20px 16px 100px" }}>
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "farm" && <FarmPage />}
        {activeTab === "schedule" && <SchedulePage />}
        {activeTab === "settings" && <SettingsPage />}
      </main>

      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 75,
          backgroundColor: "#fff",
          borderTop: `1px solid ${theme.border}`,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          paddingBottom: 15,
        }}
      >
        {[
          { id: "dashboard", label: "Главная", icon: "dashboard" },
          { id: "farm", label: "Ферма", icon: "farm" },
          { id: "schedule", label: "График", icon: "droplets" },
          { id: "settings", label: "Меню", icon: "settings" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              background: "none",
              border: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 5,
              color: activeTab === item.id ? theme.primary : theme.textSub,
              transition: "0.2s",
            }}
          >
            <Icon
              name={item.icon}
              color={activeTab === item.id ? theme.primary : theme.textSub}
            />
            <span
              style={{
                fontSize: 10,
                fontWeight: activeTab === item.id ? "bold" : "500",
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

const cardStyle = (theme) => ({
  backgroundColor: "#fff",
  padding: "16px",
  borderRadius: "16px",
  border: `1px solid ${theme.border}`,
  boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
});
