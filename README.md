# Protects Seguros

## Hostinger

Baixe [hostinger.zip](./hostinger.zip) pelo botão de download do GitHub. No gerenciador de arquivos do domínio, faça backup da instalação anterior e extraia o ZIP diretamente em public_html. Confira se public_html/index.html e public_html/assets/ estão no mesmo nível. Evite manter outro arquivo inicial como index.php ou regras antigas de redirecionamento nessa pasta. Retire o ZIP após extrair.

Abra o domínio e recarregue /#seguros. As seções usam âncoras. Não há dependência de Node, banco de dados ou reescrita de URLs. Se aparecer uma versão anterior, limpe o cache da hospedagem.

Para testar localmente use `python3 -m http.server 8000`. Para atualizar o pacote após alterações, execute `zip -r -FS hostinger.zip index.html assets` na raiz.

Marca e retrato fornecidos pela Protects. Imagens da família, do carro e do produtor rural geradas por IA. As duas últimas foram inspiradas nas campanhas da Protects. Fotos de [casa](https://images.unsplash.com/photo-1568605114967-8130f3a36994), [corrida](https://images.unsplash.com/photo-1552674605-db6ffd4facb5) e [caminhão](https://images.unsplash.com/photo-1519003722824-194d4455a60c) do Unsplash. Licença da fonte Inter em assets/LICENSE.txt.
