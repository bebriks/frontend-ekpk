import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../service/hooks"
import { fetchProducts } from "../../service/reducers/product-reducer"
import { Card } from "../../components/card"
import { Divider } from "../../components/divider"

function Main() {

  const products = useAppSelector((state) => state.products)
  const loading = useAppSelector((state) => state.products.loading)
  const error = useAppSelector((state) => state.products.error)
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(
      fetchProducts()
    )
  }, [dispatch])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div className="">
      <Divider />
      <div className="flex flex-wrap gap-[10px] justify-center">
        {products.data.map((product) => (
          <Card key={product.uuid} {...product}/>
        ))}
      </div>
    </div>
  )
}

export { Main }