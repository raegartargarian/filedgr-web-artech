import { GlobalState } from "@/containers/global/types";
import JSONFile from "@/json/ledger.json";
import { getFixtureFileUrl } from "@/shared/fixtures";

const jsonData = JSONFile as GlobalState["data"];
// Dev reads public files from a path-style gateway; test and prod keep the per-CID subdomain.
const getIPFsPubUrl = (cid: string) => {
  return jsonData?.env === "DEVELOPMENT"
    ? `https://ipfs.filedgr.network/ipfs/${cid}`
    : jsonData?.env === "TESTNET"
      ? `https://${cid}.ipfs.pub.test.filedgr.network/#/home`
      : `https://${cid}.ipfs.pub.filedgr.network/#/home`;
};
const getIPFsPrivAddr = () => {
  return jsonData?.env === "DEVELOPMENT"
    ? ".ipfs.priv.dev.filedgr.network/"
    : jsonData?.env === "TESTNET"
      ? ".ipfs.priv.test.filedgr.network/"
      : ".ipfs.priv.filedgr.network/";
};

export const getIPFSIMGAddr = (cid: string) => {
  return getFixtureFileUrl(cid) ?? getIPFsPubUrl(cid);
};
export const getIPFSIMGAddrPrivate = (cid: string) => {
  return getFixtureFileUrl(cid) ?? `https://${cid}${getIPFsPrivAddr()}`;
};
