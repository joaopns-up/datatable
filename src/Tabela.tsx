import { useEffect, useRef } from "react";
import $ from "jquery";
import "datatables.net-dt";
import { dados } from "./dados";

const Tabela = () => {
  const tabelaRef = useRef<HTMLTableElement | null>(null);

  useEffect(() => {
    if (tabelaRef.current) {
      const dataTable = $(tabelaRef.current).DataTable({
        language: {
          processing: "Processando...",
          search: "Pesquisar:",
          lengthMenu: "Mostrar _MENU_ registros",
          info: "Mostrando de _START_ até _END_ de _TOTAL_ registros",
          infoEmpty: "Mostrando 0 até 0 de 0 registros",
          infoFiltered: "(filtrado de _MAX_ registros no total)",
          loadingRecords: "Carregando...",
          zeroRecords: "Nenhum registro encontrado",
          emptyTable: "Nenhuma informação disponível na tabela",
          paginate: {
            first: "Primeiro",
            previous: "Anterior",
            next: "Próximo",
            last: "Último",
          },
          aria: {
            sortAscending: ": ativar para ordenar a coluna em ordem crescente",
            sortDescending: ": ativar para ordenar a coluna em ordem decrescente",
          },
        } as any,
      });

      return () => {
        dataTable.destroy();
      };
    }
  }, []);

  return (
    <table ref={tabelaRef} className="display">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {dados.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.nome}</td>
            <td>{item.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Tabela;