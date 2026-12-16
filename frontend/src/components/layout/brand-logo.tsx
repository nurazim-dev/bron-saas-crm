import Image from 'next/image';

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="zapis-logo" role="img" aria-label="Zapis KG">
      <Image src="/brand/symbol.svg" width={36} height={36} alt="" unoptimized />
      <span aria-hidden="true" className={inverse ? 'zapis-wordmark inverse' : 'zapis-wordmark'} />
    </span>
  );
}
