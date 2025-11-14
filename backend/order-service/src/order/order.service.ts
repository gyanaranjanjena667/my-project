import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { Order } from './order.entity';
import { CreateOrderDto } from '../dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @Inject('PRODUCT_SERVICE') private productClient: ClientProxy,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    // Call Product Service to get product details
    let product;
    try {
      product = await firstValueFrom(
        this.productClient.send({ cmd: 'get-product' }, {
          id: createOrderDto.productId,
        }),
      );
    } catch (error) {
      throw new BadRequestException(
        `Product with ID ${createOrderDto.productId} not found`,
      );
    }

    if (!product) {
      throw new BadRequestException(
        `Product with ID ${createOrderDto.productId} not found`,
      );
    }

    // Check stock availability
    if (product.stock < createOrderDto.quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    // Calculate total price (convert price to number if it's a string from DB)
    const productPrice = typeof product.price === 'string' 
      ? parseFloat(product.price) 
      : product.price;
    const totalPrice = productPrice * createOrderDto.quantity;

    // Create order
    const order = this.orderRepository.create({
      productId: createOrderDto.productId,
      quantity: createOrderDto.quantity,
      totalPrice,
      status: 'pending',
    });

    return await this.orderRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return await this.orderRepository.find();
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return order;
  }

  async findAllWithProducts(): Promise<any[]> {
    const orders = await this.orderRepository.find();
    const ordersWithProducts = await Promise.all(
      orders.map(async (order) => {
        try {
          const product = await firstValueFrom(
            this.productClient.send({ cmd: 'get-product' }, {
              id: order.productId,
            }),
          );
          return {
            ...order,
            product: product || null,
          };
        } catch (error) {
          return {
            ...order,
            product: null,
          };
        }
      }),
    );
    return ordersWithProducts;
  }

  async update(id: number, updateData: Partial<Order>): Promise<Order> {
    const order = await this.findOne(id);
    Object.assign(order, updateData);
    return await this.orderRepository.save(order);
  }

  async remove(id: number): Promise<void> {
    const result = await this.orderRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
  }
}

