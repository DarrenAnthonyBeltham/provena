use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod provena {
    use super::*;

    pub fn create_product(ctx: Context<CreateProduct>, uid: String, location: String) -> Result<()> {
        let product = &mut ctx.accounts.product;
        product.owner = ctx.accounts.signer.key();
        product.uid = uid;
        product.location = location;
        product.is_sold = false;
        Ok(())
    }

    pub fn transfer_custody(ctx: Context<TransferCustody>, new_location: String) -> Result<()> {
        let product = &mut ctx.accounts.product;
        require!(product.owner == ctx.accounts.signer.key(), ErrorCode::NotOwner);
        product.location = new_location;
        Ok(())
    }

    pub fn transfer_ownership(ctx: Context<TransferOwnership>) -> Result<()> {
        let product = &mut ctx.accounts.product;
        require!(product.owner == ctx.accounts.signer.key(), ErrorCode::NotOwner);
        product.owner = ctx.accounts.new_owner.key();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreateProduct<'info> {
    #[account(init, payer = signer, space = 8 + 32 + 50 + 50 + 1)]
    pub product: Account<'info, Product>,
    #[account(mut)]
    pub signer: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct TransferCustody<'info> {
    #[account(mut)]
    pub product: Account<'info, Product>,
    pub signer: Signer<'info>,
}

#[derive(Accounts)]
pub struct TransferOwnership<'info> {
    #[account(mut)]
    pub product: Account<'info, Product>,
    pub new_owner: SystemAccount<'info>,
    pub signer: Signer<'info>,
}

#[account]
pub struct Product {
    pub owner: Pubkey,
    pub uid: String,
    pub location: String,
    pub is_sold: bool,
}

#[error_code]
pub enum ErrorCode {
    #[msg("You are not the owner of this product.")]
    NotOwner,
}