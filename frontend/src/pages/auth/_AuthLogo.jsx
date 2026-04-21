export default function AuthLogo() {
  return (
    <div className="flex items-center gap-3 mb-8">
      <img
        src="/logo.png"
        alt="Hexaware Lumino"
        className="w-12 h-12 object-contain shrink-0"
        draggable={false}
      />
      <div>
        <p className="text-navy font-bold text-base leading-tight">Hexaware Lumino</p>
        <p className="text-silver text-[10px] font-medium tracking-widest uppercase leading-tight">
          Learn From Home
        </p>
      </div>
    </div>
  )
}
