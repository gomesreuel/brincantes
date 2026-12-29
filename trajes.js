/* Brincantes: figurinos criados para as personagens que estavam em silhueta.
   F = traje descrito em fonte publicada · P = proposta do app, para o grupo conferir e mudar. */
{
const F='fonte',P='proposta',t=(...n)=>n.map(x=>'t_'+x);
const põe=(f,g,img,pv,tj)=>{const o=FOLGUEDOS.find(q=>q.id===f).figs.find(q=>q.id===g),L=[].concat(img);o.img=L[0];if(L.length>1)o.imgs=L;else delete o.imgs;o.pv=pv;o.tj=tj};
const NAO=' A fonte não descreve a roupa dos tocadores: esta é simples, para o grupo adaptar.',LIVRE='A fonte não diz os instrumentos nem a roupa. Depois de perguntar a um brincante, escolham o instrumento e completem o figurino.';
const santos='SANTOS, M. F. (Uerj, 2011)';
/* Sergipe */
põe('parafusos','toc',t('sanfona','triangulo','zabumba'),P,'Os três instrumentos são os da ficha.'+NAO);
põe('lambesujo','rei','lambe_rei',F,'Calça vermelha brilhante, coroa de papelão dourado, peitoral de espuma com medalhas e correntes, espada prateada. Descrição de '+santos+'.');
põe('lambesujo','principe','lambe_principe',P,'O texto de '+santos+' cita o Príncipe, mas não descreve a roupa. Proposta nas cores do grupo, mais simples que a do Rei.');
põe('lambesujo','suzana','mae_suzana',F,'Vestido estampado, pano na cabeça e um grande balaio com panelas e talheres. Descrição de '+santos+' e da Folhapress (2025).');
põe('lambesujo','jua','preto_velho',F,'Calça e blusa claras, barba longa e branca, chapéu de palha e cachimbo. Descrição de '+santos+'. Na escola, cachimbo só de faz de conta.');
põe('lambesujo','feitor','feitor',F,'Calça e camisa de flanela vermelha e colete de couro. Descrição de '+santos+'. Na festa ele leva uma taca, um chicote; o app não a desenha.');
põe('lambesujo','lambe','lambe_vermelho',F,'Bermuda e gorro de flanela vermelha, foice de madeira. A pintura do corpo pertence à comunidade e não é desenhada.');
põe('lambesujo','cacique','cacique_se',F,'Penas de pavão, colares, cocar e arco e flecha. Descrição de '+santos+'.');
põe('lambesujo','filho','caboclinho_se',F,'Como os Caboclinhos: calção, penas, arco e flecha de madeira.');
põe('lambesujo','princesa','princesa_cab',P,'O texto fala da Princesa sem descrever a roupa. Proposta nas cores dos Caboclinhos.');
{const f=FOLGUEDOS.find(q=>q.id==='lambesujo');f.inst=['timbal','cuíca ou onça','reco-reco','ganzá','pandeiro','caixas'];f.falta[1]='Quais cantos acompanham o cortejo?';
 f.figs.push({id:'toc',n:'Tocador',f:'Toca na batucada dos Lambe-sujos ou na marcha dos Caboclinhos.',q:4,k:'toc'});põe('lambesujo','toc',t('onca','reco','ganza','pandeiro'),P,'Os instrumentos são os do texto de '+santos+'.'+NAO);
 f.fontes.push(['SANTOS, M. F. O drama do corpo zombador: a performance na festa do Lambe-sujo. Textos Escolhidos de Cultura e Arte Populares, Uerj, 2011 (trajes e instrumentos)','https://www.e-publicacoes.uerj.br/tecap/article/download/10454/8210/36001'],['Folhapress, 2025: a festa dos Lambe-sujos e Caboclinhos (Mãe Suzana e cores)','https://www.acessa.com/noticias/2025/10/288334-heranca-ancestral-festa-dos-lambe-sujos-e-caboclinhos-revive-luta-de-escravizados-no-sergipe.html'])}
{const v='Vestido branco com fitas coloridas e o querequexé, chocalho de lata em forma de cone. Descrição de Hugo Ribeiro. A ficha da Kizomba destaca também o vermelho no cortejo.';
 põe('taieiras','guia','taieira_branca',F,v+' As guias vão à frente das filas e começam os cantos.');põe('taieiras','taieira','taieira_branca',F,v);
 põe('taieiras','rei','taieira_rei',P,'É um menino coroado, segundo Hugo Ribeiro. O manto e a roupa branca são proposta.');
 põe('taieiras','ministro','taieira_ministro',P,'É um menino que acompanha o Rei, segundo Hugo Ribeiro. A roupa é proposta.');
 põe('taieiras','capacete','taieira_capacete',P,'São meninos que guardam os reis, segundo Hugo Ribeiro. O elmo é leitura do app para o nome da figura; a vara de fitas lembra as espadas do grupo.');
 põe('taieiras','patrao','taieira_patrao',P,'É um menino que toca o tambor com baqueta de ponta de feltro, segundo Hugo Ribeiro. A roupa é proposta.');
 const f=FOLGUEDOS.find(q=>q.id==='taieiras');f.passo='Em duplas, as Taieiras imitam um duelo com as espadas, bastões de madeira enfeitados de fitas.';f.inst.push('espadas (bastões com fitas)');f.falta[1]='O que fazem as guias e as contraguias em cada canto?';f.fontes.push(['RIBEIRO, Hugo. As Taieiras (figuras, instrumentos e trajes em Laranjeiras)','https://hugoribeiro.com.br/biblioteca-digital/Ribeiro_taieiras.pdf'])}
põe('cacumbi','toc',t('onca','ganza','reco','caixa'),P,'Os instrumentos são os da ficha.'+NAO);
{const m='A ficha diz que cada brincante tem sua roupa, sem descrevê-la. ';
 põe('cheganca','padre','padre',P,m+'Proposta: batina, estola e cruz.');põe('cheganca','rainha','moura_rainha',P,m+'Proposta de corte, com as cores do Rei mouro.');põe('cheganca','alacaia','moura_princesa',P,m+'Proposta de corte, em dourado.');
 põe('cheganca','embaixador','mouro_embaixador',P,m+'Proposta: calça larga, faixa e pano na cabeça, sem caricatura.');põe('cheganca','ministro','mouro_ministro',P,m+'Proposta: calça larga, colete e pano na cabeça, sem caricatura.')}
põe('guerreiro','lira','lira',P,'As fontes lidas citam a Lira sem descrever a roupa. Proposta com fitas, espelhos e coroa, como o resto do grupo.');
põe('guerreiro','toc',t('sanfona','pandeiro','triangulo','tambor'),P,'Os instrumentos são os da ficha.'+NAO);
{const r='Em Itabaiana, no Reisado de Dona Rosa, as figuras se dividem entre o azul e o vermelho, com fitas nas roupas e nos chapéus. ';
 põe('reisado','cabocla','cabocla',P,r+'O corte é proposta.');põe('reisado','cigana','cigana',P,'A fonte cita a Cigana sem descrever a roupa. Proposta: saia estampada, lenço, colar e pandeiro. Evitem trejeitos que zombem do povo cigano.');
 põe('reisado','viuva','viuva',P,'A fonte cita a Viúva sem descrever a roupa. Proposta: luto fechado, com lenço e leque.');põe('reisado','chiquinha','chiquinha',P,'A fonte cita Dona Chiquinha sem descrever a roupa. Proposta: vestido de chita e avental.');
 põe('reisado','jaragua','jaragua',F,'Cabeça feita de caveira de cavalo pintada ou de madeira que a imita, queixo que bate como matraca e corpo de tecido colorido. Descrição reunida de estudo da UFCA e do Reisado de Dona Rosa, de Itabaiana. Na escola, façam a cabeça de papelão.');
 põe('reisado','toc',t('zabumba','triangulo','sanfona'),P,'Os instrumentos são os da ficha.'+NAO);
 const f=FOLGUEDOS.find(q=>q.id==='reisado');f.figs.find(q=>q.id==='jaragua').f='Entra junto do boi. O barulho do queixo assusta o público, e a Dona do Baile o manda parar.';f.falta[3]='O Jaraguá daqui tem cabeça de quê?';
 f.fontes.push(['CARVALHO, José e outros. Entre pétalas e espinhos: Dona Rosa e o Reisado do Bom Jardim. Itabaiana (cores, Jaraguá)','https://periodicos.set.edu.br/cadernohumanas/article/download/2031/1203/0'],['UFCA. Estudo sobre a figura do Jaraguá no Reisado','https://sci01-ter-jne.ufca.edu.br/cppgi/enviar_arquivo/FINAL.sN3dLYKMgVYsqUKqfKSN.pdf'])}
põe('goncalo','mariposa','mariposa',P,'As fontes dizem que ela leva a imagem do santo, mas não descrevem a roupa. Proposta: vestido estampado e lenço.');
põe('goncalo','cantora','cantora',P,'A fonte não descreve a roupa. Proposta: vestido estampado.');
põe('goncalo','toc',t('violao','violao','cavaco'),P,'Dois violões de sete cordas e um cavaquinho, segundo Oliveira (2024).'+NAO);
põe('pareia','toc',['tp_atabaque','tp_onca','tp_ganza'],P,'Atabaque, porca e ganzá, como na ficha. A estampa acompanha a roupa das mulheres; o corte é proposta.');
põe('aboio','toc',['tb_pandeiro','tb_ganza','tb_tambor','tb_onca'],F,'Roupa branca e lenço vermelho, como todos na roda de domingo. Os instrumentos são os da ficha.');
/* Alagoas */
põe('pastoril','pastor','pastor',P,'A fonte diz que é um menino de 12 ou 13 anos, sem descrever a roupa. Proposta: colete, calção, chapéu de palha e cajado.');
['pastoril','presepio','cheganca_al','fandango','bumba','baianas','taieira_al','quilombo','cambindas','maracatu_al','matuto','coco','quadrilha','gigantoes','mascarados','boi_pe'].forEach(f=>põe(f,'toc','t_livre',P,LIVRE));
põe('reisado_al','toc',['t_pandeiro','t_livre','t_livre'],P,'O pandeiro é citado na fonte; os outros instrumentos, não.'+NAO);
põe('cheganca_al','padre','padre',P,'A fonte diz que o Padre-Capelão se veste conforme o papel. Proposta: batina, estola e cruz.');
põe('bumba','doutor','doutor',P,'A fonte cita o Doutor sem descrever a roupa. Proposta de doutor de comédia: casaca, cartola e maleta.');
põe('bumba','capitao','capitao_mato',P,'A fonte cita a figura sem descrever a roupa. Proposta: couro e corda. O Capitão do Mato caçava pessoas escravizadas: em cena, o riso deve ser dele, nunca de quem ele persegue.');
põe('bumba','perna','perna_pau',F,'Vem em andas, como registra Mello Moraes Filho. As calças listradas são proposta. Na escola, usem latas baixas ou só a calça comprida.');
põe('bumba','morto','morto_vivo',P,'A fonte só cita o nome. Proposta: um brincante com um boneco de pano preso ao corpo, para confundir quem carrega quem.');
põe('taieira_al','ministro','ministro_al',F,'Calção balofo, em seda brilhosa de cor forte. Descrição de Dantas (2013). O resto é proposta.');
põe('quilombo','paivelho','preto_velho',F,'Barba branca e chapéu de palha, como registra Dantas (2013). O resto é proposta.');
põe('negra','dirigente','dirigente',F,'Terno preto e bolsa de mulher a tiracolo. Descrição de Dantas (2013).');
põe('negra','toc',t('bombo','caixa','ganza','reco'),P,'Bombo, caixa, ganzá e reco-reco, como na fonte.'+NAO);
põe('cambindas','embaixador','embaixador_cam',P,'A fonte cita os Embaixadores sem descrever a roupa. Proposta no verde e amarelo do grupo de São Miguel dos Milagres.');
{const c='A Asfopal diz que o grupo se veste como o Reisado. O corte e as cores são proposta.';põe('caboclinhas','bandeira','caboclinha_bandeira',P,c);põe('caboclinhas','rei','caboclinha_rei',P,c);põe('caboclinhas','rainha','caboclinha_rainha',P,c)}
{const b='Banda de pífanos: dois pífanos, zabumba, caixa ou tarol e pratos.'+NAO;põe('caboclinhas','toc',t('pifano','pifano','zabumba','caixa'),P,b);põe('mane','toc',t('pifano','pifano','zabumba'),P,b);põe('bando','toc',t('pifano','zabumba','caixa','pratos'),P,b)}
põe('matuto','mestre','mestre_matuto',F,'Camisa de chita ou roupa comum. Descrição de Dantas (2013).');
põe('matuto','centro','centro_matuto',F,'Uma das três veste verde e faz as vezes de Diana. Descrição de Dantas (2013). O corte é proposta.');
{const q='Personagem do casamento matuto. A fonte não descreve a roupa: esta é proposta, com capricho de dia de festa.';põe('quadrilha','noiva','noiva',P,q);põe('quadrilha','noivo','noivo',P,q);põe('quadrilha','padre','padre',P,q);põe('quadrilha','delegado','delegado',P,q)}
põe('gigantoes','boneca','boneca',F,'Boneca de dois a três metros vestida de chitão colorido, com alguém dançando por dentro. Descrição da Asfopal. O rosto é desenho do app.');
põe('gigantoes','povo',['povo_f','povo_m'],P,'Roupa de festa de rua. Venham como quiserem.');
/* Pernambuco */
põe('nacao','caboclo','arreiama',F,'Cocar de penas, palha, contas, lantejoulas e espelhos, como na peça do Museu Afro Brasil, que é do maracatu rural. Confiram as cores da nação.');
põe('nacao','toc',['tn_alfaia','tn_alfaia','tn_caixa','tn_gongue','tn_ganza','tn_alfaia'],P,'Alfaias, caixa, gonguê e ganzá, como na fonte. A roupa é proposta, na cor da nação.');
põe('solto','mestre','mestre_solto',P,'A fonte fala do apito, com que ele dá os sinais. A roupa e a bengala são proposta.');
põe('solto','toc',t('caixa','bombo','trombone','trompete'),P,'Tarol, bombo, trombone e trompete, como na fonte.'+NAO);
põe('cavalo','toc',t('rabeca','pandeiro','reco','ganza'),P,'Rabeca, pandeiro, bage de taboca e mineiro, como na fonte. Eles tocam sentados num banco.'+NAO);
põe('caboclinho_pe','toc',t('gaita','caixa','bombo','caracaxa'),P,'Gaita, tarol, bombo e caracaxá, como no parecer do Iphan.'+NAO);
põe('frevo','toc',['fr_trompete','fr_trombone','fr_trompete','fr_trombone','fr_caixa','fr_surdo'],P,'A fonte fala em orquestra, sem listar. A escolha dos instrumentos e o uniforme são proposta.');
põe('bloco','coro','coro_bloco',P,'A fonte não descreve a fantasia do coro, que muda a cada ano. Proposta: vestido longo e chapéu de flores, tudo na mesma cor.');
põe('bloco','toc',['bl_violao','bl_banjo','bl_cavaco'],P,'Violão, banjo e cavaquinho, como na fonte. O colete na cor do bloco é proposta.');
põe('mascarados','alma','alma_nova',F,'Túnica branca e máscara de caveira. No Recife, o capuz é pontudo; aqui ele virou véu arredondado, porque o outro lembra um grupo racista dos Estados Unidos.');
põe('urso','cartaz','porta_cartaz',P,'A fonte fala do cartaz que abre o desfile. A roupa é proposta.');
põe('urso','povo',['povo_f','povo_m'],P,'Roupa de carnaval de rua. Venham como quiserem.');
põe('urso','toc',t('sanfona','pandeiro','triangulo','reco','surdo'),P,'Instrumentos citados na fonte.'+NAO);
põe('boi_pe','povo',['povo_f','povo_m'],P,'Roupa de carnaval de rua. Venham como quiserem.');
põe('ciranda','mestre','mestre_ciranda',P,'A fonte não descreve a roupa. Proposta: camisa estampada e chapéu de palha.');
põe('ciranda','musico',t('zabumba','caixa','ganza'),P,'Bombo ou zabumba, caixa e ganzá, como na fonte.'+NAO);
põe('ciranda','cirandeira',['cirandeira','cirandeira','cirandeiro'],P,'A fonte não descreve traje. Proposta para palco: saia rodada estampada e camisa da mesma cor. Na praça, dança-se com a roupa do corpo.');
/* A brincadeira da turma: só os tocadores ganham figurino; o resto fica em branco de propósito */
põe('turma','toc',t('pandeiro','zabumba','triangulo'),P,'Exemplos de instrumento. Troquem pelos que a turma toca.');
['mestre','brincante'].forEach(g=>{FOLGUEDOS.find(q=>q.id==='turma').figs.find(q=>q.id===g).tj='Esta figura fica em branco de propósito: o figurino é da turma. Criem no Alinhavo e anotem aqui os materiais.'});
}
