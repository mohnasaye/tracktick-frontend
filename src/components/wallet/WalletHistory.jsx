"use client"
import {Icon} from "@iconify/react/dist/iconify.js"
import {useState} from "react"

const WalletHistory = ({wallets, loading, onRefresh}) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [sortOrder, setSortOrder] = useState("desc") // 'asc' or 'desc'

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getTransactionType = (wallet) => {
    if (wallet.credit > 0) return "credit"
    if (wallet.debit > 0) return "debit"
    return "neutral"
  }

  const getTransactionIcon = (type) => {
    switch (type) {
      case "credit":
        return "ri:arrow-down-line"
      case "debit":
        return "ri:arrow-up-line"
      default:
        return "ri:exchange-line"
    }
  }

  const getTransactionColor = (type) => {
    switch (type) {
      case "credit":
        return "theme-success"
      case "debit":
        return "theme-danger"
      default:
        return "theme-text-muted"
    }
  }

  // Sort wallets by date
  const sortedWallets = [...wallets].sort((a, b) => {
    const dateA = new Date(a.created_at)
    const dateB = new Date(b.created_at)
    return sortOrder === "desc" ? dateB - dateA : dateA - dateB
  })

  // Pagination
  const totalPages = Math.ceil(sortedWallets.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedWallets = sortedWallets.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  const handleSortToggle = () => {
    setSortOrder(sortOrder === "desc" ? "asc" : "desc")
  }

  if (loading) {
    return (
      <div className="theme-component h-full">
        <div className="p-6 flex items-center justify-center">
          <div className="text-center">
            <Icon
              icon="eos-icons:loading"
              className="text-4xl text-primary-600 dark:text-primary-400 animate-spin mb-3"
            />
            <p className="theme-text-muted mb-0">Loading transactions...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="theme-component h-full">
      {/* Header */}
      <div className="header">
        <h6 className="text-lg mb-0 font-semibold">Transaction History</h6>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSortToggle}
            className="secondary flex items-center gap-2">
            <Icon
              icon={sortOrder === "desc" ? "ri:sort-desc" : "ri:sort-asc"}
            />
            {sortOrder === "desc" ? "Newest" : "Oldest"}
          </button>
          <button onClick={onRefresh} className="flex items-center gap-2">
            <Icon icon="ri:refresh-line" />
            Refresh
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-0">
        {wallets.length === 0 ? (
          <div className="text-center py-12">
            <Icon
              icon="ri:wallet-3-line"
              className="text-6xl text-neutral-400 dark:text-neutral-500 mb-3"
            />
            <h6 className="text-lg mb-2">No Transactions Found</h6>
            <p className="theme-text-muted mb-0">
              Your wallet transactions will appear here once you make your first
              transaction.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Credit</th>
                    <th>Debit</th>
                    <th>Balance</th>
                    <th>ID</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedWallets.map((wallet) => {
                    const transactionType = getTransactionType(wallet)
                    return (
                      <tr key={wallet.id}>
                        <td>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">
                              {formatDate(wallet.created_at)}
                            </span>
                            <span className="text-xs theme-text-muted">
                              {new Date(wallet.created_at).toLocaleTimeString()}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div
                            className={`flex items-center gap-2 ${getTransactionColor(transactionType)}`}>
                            <Icon icon={getTransactionIcon(transactionType)} />
                            <span className="text-sm font-medium capitalize">
                              {transactionType}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`font-semibold ${wallet.credit > 0 ? "theme-success" : "theme-text-muted"}`}>
                            {wallet.credit > 0
                              ? formatCurrency(wallet.credit)
                              : "-"}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`font-semibold ${wallet.debit > 0 ? "theme-danger" : "theme-text-muted"}`}>
                            {wallet.debit > 0
                              ? formatCurrency(wallet.debit)
                              : "-"}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`font-bold ${wallet.balance >= 0 ? "theme-success" : "theme-danger"}`}>
                            {formatCurrency(wallet.balance)}
                          </span>
                        </td>
                        <td>
                          <span className="text-xs theme-text-muted font-mono">
                            {wallet.id.substring(0, 8)}...
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="header">
                <span className="text-sm theme-text-muted">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(startIndex + itemsPerPage, wallets.length)} of{" "}
                  {wallets.length} transactions
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="secondary disabled:opacity-50 disabled:cursor-not-allowed">
                    <Icon icon="ri:arrow-left-line" />
                  </button>
                  <span className="text-sm px-3">
                    {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="secondary disabled:opacity-50 disabled:cursor-not-allowed">
                    <Icon icon="ri:arrow-right-line" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default WalletHistory
