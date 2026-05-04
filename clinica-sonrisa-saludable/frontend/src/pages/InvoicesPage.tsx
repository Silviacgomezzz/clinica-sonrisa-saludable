import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

interface Payment {
  id: string;
  amount: number;
}

interface Invoice {
  id: string;
  totalAmount: number;
  payments: Payment[];
  issuedAt: string;
}

function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [paymentAmount, setPaymentAmount] = useState<{ [key: string]: number }>({});

  const loadInvoices = async () => {
    try {
      const data = await apiFetch("/invoices");
      setInvoices(data);
    } catch (error) {
      console.error("Error cargando facturas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const calculateTotals = (invoice: Invoice) => {
    const totalPaid = invoice.payments.reduce((sum, p) => sum + p.amount, 0);
    return {
      totalPaid,
      pending: invoice.totalAmount - totalPaid
    };
  };

  const registerPayment = async (invoiceId: string) => {
    const amount = paymentAmount[invoiceId];
    if (!amount || amount <= 0) return;

    try {
      await apiFetch(`/invoices/${invoiceId}/payments`, {
        method: "POST",
        body: JSON.stringify({ amount })
      });
      setPaymentAmount({ ...paymentAmount, [invoiceId]: 0 });
      loadInvoices();
    } catch (error) {
      alert("Error registrando pago");
    }
  };

  if (loading) return <p>Cargando facturas...</p>;

  return (
    <div>
      <div className="card">
        <h2>Gestión de facturas</h2>
      </div>

      {invoices.length === 0 ? (
        <div className="card">
          <p>No hay facturas registradas.</p>
        </div>
      ) : (
        invoices.map((invoice) => {
          const { totalPaid, pending } = calculateTotals(invoice);

          return (
            <div key={invoice.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <strong>Factura #{invoice.id}</strong>
                {pending === 0 ? (
                  <span className="status-success">Pagada</span>
                ) : (
                  <span className="status-warning">Pendiente</span>
                )}
              </div>

              <p><strong>Total:</strong> {invoice.totalAmount} €</p>
              <p><strong>Total pagado:</strong> {totalPaid} €</p>
              <p><strong>Pendiente:</strong> {pending} €</p>

              {pending > 0 && (
                <div style={{ marginTop: "10px" }}>
                  <input
                    type="number"
                    placeholder="Importe pago"
                    value={paymentAmount[invoice.id] || ""}
                    onChange={(e) =>
                      setPaymentAmount({
                        ...paymentAmount,
                        [invoice.id]: Number(e.target.value)
                      })
                    }
                  />
                  <button
                    className="btn btn-success"
                    onClick={() => registerPayment(invoice.id)}
                  >
                    Registrar pago
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default InvoicesPage;
