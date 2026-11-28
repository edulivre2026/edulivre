(() => {
 const client=()=>{if(!window.supabaseClient||window.SUPABASE_URL.includes('YOUR-PROJECT')) throw Error('Configurez l’URL et la clé publique Supabase dans supabase-client.js.');return window.supabaseClient};
 const fail=(e)=>{throw Error(e?.message||'Erreur Supabase. Réessayez.')};
 window.EduLivreDB={
  client,
  async session(){const {data,error}=await client().auth.getSession();if(error)fail(error);return data.session},
  async user(){const {data,error}=await client().auth.getUser();if(error)fail(error);return data.user},
  async role(){const u=await this.user();if(!u)return null;const {data,error}=await client().from('user_roles').select('role').eq('user_id',u.id).maybeSingle();if(error)fail(error);return data?.role||'client'},
  async products(){const {data,error}=await client().from('products').select('*').eq('available',true).order('id');if(error)fail(error);return data},
  async order(cart,delivery,details,payment,attempt,expected){const user=await this.user();if(!user)throw Error('Connectez-vous pour passer commande.');const items=Object.entries(cart).map(([product_id,quantity])=>({product_id:Number(product_id),quantity}));const {data,error}=await client().rpc('create_demo_order',{p_attempt_id:attempt,p_items:items,p_delivery:delivery,p_customer:details,p_payment_method:payment,p_expected_total_minor:expected});if(error)fail(error);return data},
  async myOrders(){const {data,error}=await client().from('orders').select('*').order('created_at',{ascending:false}).limit(100);if(error)fail(error);return data},
  async adminOrders(offset=0,status=null){const q=client().from('orders').select('*').order('created_at',{ascending:false}).range(offset,offset+49);if(status&&status!=='Tous les statuts')q.eq('status',status);const {data,error}=await q;if(error)fail(error);return data},
  async updateStatus(id,status,expected){const {data,error}=await client().from('orders').update({status}).eq('id',id).eq('updated_at',expected).select().maybeSingle();if(error)fail(error);if(!data)throw Error('Cette commande a été modifiée ailleurs. Actualisez la liste.');return data},
  async adminProducts(){const {data,error}=await client().from('products').select('*').order('id');if(error)fail(error);return data},
  async saveProduct(product){const {data,error}=await client().from('products').upsert(product).select().single();if(error)fail(error);return data},
  async deleteProduct(id){const {error}=await client().from('products').delete().eq('id',id);if(error)fail(error)}
 };
})();
