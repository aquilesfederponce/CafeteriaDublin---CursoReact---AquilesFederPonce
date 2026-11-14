function Loader() {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-3">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#D97F30] border-t-transparent"></div>
      <h2 className="text-[#F5E6D3] font-semibold">Cargando...</h2>
    </div>
  );
}

export default Loader;
