import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Mesachats} from '../models';
import {MesachatsRepository} from '../repositories';

export class MesachatsController {
  constructor(
    @repository(MesachatsRepository)
    public mesachatsRepository : MesachatsRepository,
  ) {}

  @post('/mesachatss')
  @response(200, {
    description: 'Mesachats model instance',
    content: {'application/json': {schema: getModelSchemaRef(Mesachats)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Mesachats, {
            title: 'NewMesachats',
            exclude: ['id'],
          }),
        },
      },
    })
    mesachats: Omit<Mesachats, 'id'>,
  ): Promise<Mesachats> {
    return this.mesachatsRepository.create(mesachats);
  }

  @get('/mesachatss/count')
  @response(200, {
    description: 'Mesachats model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Mesachats) where?: Where<Mesachats>,
  ): Promise<Count> {
    return this.mesachatsRepository.count(where);
  }

  @get('/mesachatss')
  @response(200, {
    description: 'Array of Mesachats model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Mesachats, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Mesachats) filter?: Filter<Mesachats>,
  ): Promise<Mesachats[]> {
    return this.mesachatsRepository.find(filter);
  }

  @patch('/mesachatss')
  @response(200, {
    description: 'Mesachats PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Mesachats, {partial: true}),
        },
      },
    })
    mesachats: Mesachats,
    @param.where(Mesachats) where?: Where<Mesachats>,
  ): Promise<Count> {
    return this.mesachatsRepository.updateAll(mesachats, where);
  }

  @get('/mesachatss/{id}')
  @response(200, {
    description: 'Mesachats model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Mesachats, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Mesachats, {exclude: 'where'}) filter?: FilterExcludingWhere<Mesachats>
  ): Promise<Mesachats> {
    return this.mesachatsRepository.findById(id, filter);
  }

  @patch('/mesachatss/{id}')
  @response(204, {
    description: 'Mesachats PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Mesachats, {partial: true}),
        },
      },
    })
    mesachats: Mesachats,
  ): Promise<void> {
    await this.mesachatsRepository.updateById(id, mesachats);
  }

  @put('/mesachatss/{id}')
  @response(204, {
    description: 'Mesachats PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() mesachats: Mesachats,
  ): Promise<void> {
    await this.mesachatsRepository.replaceById(id, mesachats);
  }

  @del('/mesachatss/{id}')
  @response(204, {
    description: 'Mesachats DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.mesachatsRepository.deleteById(id);
  }
}
