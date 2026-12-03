export interface QRCode {
  slug: string;
  name: string;
  logo: string;
  background: string;
  foreground: string;
  whiteLogo: boolean;
  value: string;
  caption?: string;
}

export const donatePageQRCode: QRCode = {
  slug: "share",
  name: "Bos Eriko",
  logo: "/icon.svg",
  background: "#f7b43d",
  foreground: "#1a1714",
  whiteLogo: false,
  value: "https://boseriko.com/donate",
  caption: "Scan to donate",
};

export const qrCodes: QRCode[] = [
  {
    slug: "paypal",
    name: "PayPal",
    logo: "/donate/paypal.svg",
    background: "#003087",
    foreground: "#ffffff",
    whiteLogo: true,
    value: "https://www.paypal.com/paypalme/boseriko",
    caption: "PayPal.me",
  },
  {
    slug: "maya",
    name: "Maya",
    logo: "/donate/maya.svg",
    background: "#000000",
    foreground: "#ffffff",
    whiteLogo: false,
    value:
      "00020101021127780012com.p2pqrpay0111PAPHPHM1XXX02089996440304126393538202290515+63-935-38202295204601653036085802PH5915Bos Eriko Reyes6013Tondo, Manila63046F7F",
  },
  {
    slug: "gcash",
    name: "GCash",
    logo: "/donate/gcash.svg",
    background: "#007cff",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127830012com.p2pqrpay0111GXCHPHM2XXX02089996440303152170200000006560417DWQM4TK3JDNWDO1TE5204601653036085802PH5912B** ER**O R.6007BULACAN6104123463047008",
  },
  {
    slug: "gotyme",
    name: "GoTyme",
    logo: "/donate/gotyme.svg",
    background: "#2d2d3a",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111GOTYPHM2XXX02089996440304120129138095835204601653036085802PH5915BOS ERIKO REYES6015San Jose Del Mo6304842D",
  },
  {
    slug: "wise",
    name: "Wise",
    logo: "/donate/wise.svg",
    background: "#9fe870",
    foreground: "#163300",
    whiteLogo: false,
    value:
      "00020101021127570012com.p2pqrpay0111TRWIPHM2XXX020899964403041020067208415204601653036085802PH5922Bos Eriko Ferrer Reyes6015San Jose Del Mo6304E926",
  },
  {
    slug: "unionbank",
    name: "UnionBank",
    logo: "/donate/unionbank.svg",
    background: "#ff8000",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111UBPHPHMMXXX02089996440304121022700377275204601653036085802PH5923BOS ERIKO  FERRER REYES6015SAN JOSE DEL MO63047136",
  },
  {
    slug: "bdo",
    name: "BDO",
    logo: "/donate/bdo.svg",
    background: "#0b2972",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111BNORPHMMXXX02089996440304120015709020015204601653036085802PH5903Bos6011Makati City6304B679",
  },
];

export const allQRCodes: QRCode[] = [...qrCodes, donatePageQRCode];
