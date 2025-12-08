import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js';
import { Program, AnchorProvider, Idl, web3 } from '@project-serum/anchor';
import idl from './idl.json';

const PROGRAM_ID = new PublicKey("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");
const network = clusterApiUrl('devnet');
const opts = { preflightCommitment: "processed" as web3.Commitment };

export const getProgram = (wallet: any) => {
  const connection = new Connection(network, opts.preflightCommitment);
  
  const provider = new AnchorProvider(
    connection, 
    wallet, 
    opts
  );

  return new Program(idl as Idl, PROGRAM_ID, provider);
};