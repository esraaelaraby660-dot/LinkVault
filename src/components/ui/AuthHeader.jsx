
export default function AuthHeader({icon,title, subTitle, badgeText}) {
  return (
    <div className="flex flex-col justify-center items-center gap-1">
      <div className="bg-bg-auth-badge capitalize flex items-center gap-1.5 border border-border-auth-badge text-text-auth-badge rounded-badges px-auth-badge-11-8 py-auth-badge-3-8">
        {icon && <span className="w-3.5 h-3.5 ">{icon}</span>}
        <span className="font-semibold text-caption leading-4 tracking-normal text-center">{badgeText}</span>
      </div>
      <h1 className="text-text-primary font-extrabold leading-9 tracking-h1-0-75 text-3xl text-primary">{title}</h1>
      <p className="font-normal text-body tracking-normal leading-22-75 text-center text-text-secondary">{subTitle}</p>
    </div>
  )
}
