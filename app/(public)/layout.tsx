import { BingoContextProvider } from "@/components/context/bingo-context";

type PublicLayoutProps = {
  children: React.ReactNode;
};

const PublicLayout = ({ children }: PublicLayoutProps) => {
  return <BingoContextProvider>{children}</BingoContextProvider>;
};

export default PublicLayout;
