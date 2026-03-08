import React, { useState } from "react";
import { useRouter } from "../contexts/RouterContext";
import Sidebar from "../components/Sidebar";
import Dashboard from "./Dashboard";
import ContentPage from "./ContentPage";
import PetugasGerai from "./PetugasGerai";
import MasterGerai from "./MasterGerai";
import JenisDana from "./JenisDana";
import MasterPekerjaan from "./MasterPekerjaan";
import MasterPendidikan from "./MasterPendidikan";
import MasterBank from "./MasterBank";
import JenisKotak from "./JenisKotak";

import DataDonatur from "./DataDonatur";
import DonaturBaru from "./DonaturBaru";
import DonaturKeluar from "./DonaturKeluar";
import PerubahanDonasi from "./PerubahanDonasi";
import Transaksi from "./Transaksi";
import Trandon from "./Trandon";
import NotaGrup from "./NotaGrup";
import LaporanPenarikanPerkolektor from "./LaporanPenarikanPerkolektor";
import DonaturBlmTertarik from "./DonaturBlmTertarik";
import KwitansiDonatur from "./KwitansiDonatur";
import CetakKartuDonatur from "./CetakKartuDonatur";
import LaporanTabQurban from "./LaporanTabQurban";

import DataKotak from "./DataKotak";
import KotakBaru from "./KotakBaru";
import KotakKeluar from "./KotakKeluar";
import TransaksiKotak from "./TransaksiKotak";
import NotaGrupKotak from "./NotaGrupKotak";
import EvaluasiKotak from "./EvaluasiKotak";
import KotakBelumTertarik from "./KotakBelumTertarik";
import PenerimaanKotak from "./PenerimaanKotak";
import CetakKwitansiKotak from "./CetakKwitansiKotak";
import CetakKartuKotak from "./CetakKartuKotak";

import HariLibur from "./HariLibur";
import EntriTarget from "./EntriTarget";
import DataTargetKotak from "./DataTargetKotak";
import DataPelacakan from "./DataPelacakan";
import LaporanTarget from "./LaporanTarget";
import SettingPeta from "./SettingPeta";
import Monitoring from "./Monitoring";

import TransaksiInsidental from "./TransaksiInsidental";
import LaporanInsidental from "./LaporanInsidental";
import LaporanNotaInsidental from "./LaporanNotaInsidental";
import PerJenisDana from "./PerJenisDana";

import CetakSurat from "./CetakSurat";

import DivisiAnggaran from "./DivisiAnggaran";

import LaporanWhatsapp from "./LaporanWhatsapp";

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");
  const { currentPath } = useRouter();

  const renderContent = () => {
    const path = currentPath.replace("#/", "");

    switch (path) {
      case "dashboard":
        return <Dashboard />;
      case "mastergerai":
        return <MasterGerai />;
      case "petugasgerai":
        return <PetugasGerai />;
      case "jenisdana":
        return <JenisDana />;
      case "masterpekerjaan":
        return <MasterPekerjaan />;
      case "masterpendidikan":
        return <MasterPendidikan />;
      case "masterbank":
        return <MasterBank />;
      case "jeniskotak":
        return <JenisKotak />;
      case "importdata":
        return (
          <ContentPage
            title="Import Data"
            description="Import data dari file Excel/CSV"
          />
        );
      case "datadonatur":
        return <DataDonatur />;
      case "donaturbaru":
        return <DonaturBaru />;
      case "donaturkeluar":
        return <DonaturKeluar />;
      case "perubahandonasi":
        return <PerubahanDonasi />;
      case "transaksi":
        return <Transaksi />;
      case "trandon":
        return <Trandon />;
      case "notagrup":
        return <NotaGrup />;
      case "laporanpenarikanperkolektor":
        return <LaporanPenarikanPerkolektor />;
      case "donaturblmtertarik":
        return <DonaturBlmTertarik />;
      case "kwitansidonatur":
        return <KwitansiDonatur />;
      case "cetakkartudonatur":
        return <CetakKartuDonatur />;
      case "laporantabqurban":
        return <LaporanTabQurban />;
      case "datakotak":
        return <DataKotak />;
      case "kotakbaru":
        return <KotakBaru />;
      case "kotakkeluar":
        return <KotakKeluar />;
      case "transaksikotak":
        return <TransaksiKotak />;

      case "notagrupkotak":
        return <NotaGrupKotak />;
      case "evaluasikotak":
        return <EvaluasiKotak />;
      case "kotakblmtertarik":
        return <KotakBelumTertarik />;
      case "penerimaankotak":
        return <PenerimaanKotak />;
      case "cetakkwitansikotak":
        return <CetakKwitansiKotak />;
      case "cetakkartukotak":
        return <CetakKartuKotak />;
      case "harilibur":
        return <HariLibur />;
      case "entritarget":
        return <EntriTarget />;
      case "datatargetkotak":
        return <DataTargetKotak />;
      case "datapelacakan":
        return <DataPelacakan />;
      case "laporantarget":
        return <LaporanTarget />;
      case "settingpeta":
        return <SettingPeta />;
      case "monitoring":
        return <Monitoring />;
      case "transaksiinsidental":
        return <TransaksiInsidental />;

      case "laporaninsidental":
        return <LaporanInsidental />;
      case "laporannotainsidental":
        return <LaporanNotaInsidental />;

      case "perjenisdana":
        return <PerJenisDana />;

      case "cetaksurat":
        return <CetakSurat />;
      case "divisianggaran":
        return <DivisiAnggaran />;
      case "laporanwhatsapp":
        return <LaporanWhatsapp />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        activeItem={activeItem}
        setActiveItem={setActiveItem}
      />
      <div className="flex-1 overflow-auto">{renderContent()}</div>
    </div>
  );
};

export default Layout;
